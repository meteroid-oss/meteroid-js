import { Entitlements } from "./api/entitlements.js";
import { createMeteroidClientContext } from "./index.js";
import type { CustomerEntitlement } from "./models/customerEntitlement.js";
import type { EntitlementSnapshot } from "./models/entitlementSnapshot.js";
import type { MeteroidClientRequestContext } from "./request.js";

const DEFAULT_API_URL = "https://api.meteroid.com";
const REFRESH_BEFORE_MS = 60_000;
const FOCUS_THROTTLE_MS = 30_000;

/** What your backend answers with the token it minted, as Meteroid answered it or just the token. */
export type TokenResponse = {
  token: string;
  expires_at?: string | null | undefined;
  expiresAt?: string | Date | null | undefined;
  api_url?: string | null | undefined;
  apiUrl?: string | null | undefined;
  /** The hosted portal's URL, the token included; its origin hosts the embeds. */
  url?: string | null | undefined;
  portal_url?: string | null | undefined;
  portalUrl?: string | null | undefined;
};

export type GetToken = () => string | TokenResponse | Promise<string | TokenResponse>;

export type MeteroidOptions = {
  /** Fetches a customer token from your backend, which mints it with its secret key. */
  getToken?: GetToken | undefined;
  /** A publishable key (`pk_…`), for the public routes when no customer is signed in. */
  publishableKey?: string | undefined;
  /** The REST API's URL; else the token's `api_url`, else `https://api.meteroid.com`. */
  apiUrl?: string | undefined;
  /** The portal's origin, for embeds; else the origin of the token's `url`. */
  portalUrl?: string | undefined;
  /** Load the entitlements now and on window focus (default `true` with `getToken`). */
  autoRefresh?: boolean | undefined;
  fetch?: typeof fetch | undefined;
  maxRetries?: number | undefined;
};

export type MeteroidStatus = "idle" | "loading" | "ready" | "error";

export type MeteroidState = {
  status: MeteroidStatus;
  entitlements?: EntitlementSnapshot | undefined;
  error?: unknown;
};

/** A feature as the last snapshot answers it, without a request. */
export type FeatureAccess = {
  feature: string;
  allowed: boolean;
  entitlement?: CustomerEntitlement | undefined;
  /** Usage and limit of a `limit` feature, decimal strings. */
  used?: string | undefined;
  limit?: string | undefined;
  remaining?: string | undefined;
};

type Held = { token: string; expiresAt?: number | undefined; apiUrl?: string | undefined; portalUrl?: string | undefined };

/** Holds the customer token: fetched once at a time, again before it expires or once refused. */
export class TokenSource {
  #held: Held | undefined;
  #pending: Promise<Held> | undefined;

  constructor(
    private readonly getToken: GetToken,
    private readonly now: () => number = Date.now,
  ) {}

  async current(): Promise<Held> {
    const held = this.#held;
    if (held && (held.expiresAt === undefined || this.now() < held.expiresAt - REFRESH_BEFORE_MS)) {
      return held;
    }
    return this.fetch();
  }

  /** Forgets `token` when it is the one held, so that the next call fetches another. */
  reject(token: string): void {
    if (this.#held?.token === token) this.#held = undefined;
  }

  fetch(): Promise<Held> {
    this.#pending ??= (async () => {
      try {
        this.#held = normalize(await this.getToken());
        return this.#held;
      } finally {
        this.#pending = undefined;
      }
    })();
    return this.#pending;
  }
}

function normalize(answer: string | TokenResponse): Held {
  if (typeof answer === "string") return { token: answer };
  if (!answer || typeof answer.token !== "string") {
    throw new TypeError("getToken must return a token, or an object with a `token`");
  }
  const expires = answer.expires_at ?? answer.expiresAt;
  const expiresAt = expires == null ? undefined : new Date(expires).getTime();
  const portal = answer.portal_url ?? answer.portalUrl ?? answer.url;
  return {
    token: answer.token,
    expiresAt: expiresAt !== undefined && Number.isFinite(expiresAt) ? expiresAt : undefined,
    apiUrl: answer.api_url ?? answer.apiUrl ?? undefined,
    portalUrl: portal ? new URL(portal).origin : undefined,
  };
}

/** The client API for one customer (or anonymous with a publishable key), and its entitlements. */
export class Meteroid {
  /** The request context a resource of the client API takes: see `use`. */
  readonly context: MeteroidClientRequestContext;
  readonly tokens: TokenSource | undefined;
  #state: MeteroidState = { status: "idle" };
  #listeners = new Set<() => void>();
  #loading: Promise<void> | undefined;
  #lastFocus = 0;
  #detach: (() => void) | undefined;
  #resources = new Map<Function, unknown>();

  constructor(private readonly options: MeteroidOptions) {
    const { getToken, publishableKey } = options;
    if (!getToken && !publishableKey) {
      throw new TypeError("Pass `getToken` (a customer) or `publishableKey` (anonymous)");
    }
    this.tokens = getToken ? new TokenSource(getToken) : undefined;
    const tokens = this.tokens;
    this.context = createMeteroidClientContext({
      baseURL: options.apiUrl ?? DEFAULT_API_URL,
      fetch: this.#fetch(options.fetch),
      maxRetries: options.maxRetries,
      ...(tokens
        ? {
            tokenProvider: async ({ rejected }) => {
              if (rejected !== undefined) tokens.reject(rejected);
              return (await tokens.current()).token;
            },
          }
        : { apiKey: publishableKey }),
    });
    if (tokens && options.autoRefresh !== false) {
      void this.refresh().catch(() => undefined);
      this.#attachFocus();
    }
  }

  /**
   * A resource of the client API, for this customer: `meteroid.use(Invoices).list()`. Only the
   * resources a page uses are bundled.
   */
  use<T>(Resource: new (context: MeteroidClientRequestContext) => T): T {
    let resource = this.#resources.get(Resource) as T | undefined;
    if (resource === undefined) {
      resource = new Resource(this.context);
      this.#resources.set(Resource, resource);
    }
    return resource;
  }

  /** The REST API's URL the client calls, once a token named one. */
  async apiUrl(): Promise<string> {
    if (this.options.apiUrl) return this.options.apiUrl;
    return (this.tokens && (await this.tokens.current()).apiUrl) || DEFAULT_API_URL;
  }

  /** The portal's origin and a valid token, for an embed. */
  async portal(): Promise<{ url: string; token: string }> {
    if (!this.tokens) throw new Error("Embeds need a customer: pass `getToken`");
    const held = await this.tokens.current();
    const url = this.options.portalUrl ?? held.portalUrl;
    if (!url) throw new Error("No portal URL: pass `portalUrl`, or return the minted `url` from getToken");
    return { url: url.replace(/\/+$/, ""), token: held.token };
  }

  getSnapshot = (): MeteroidState => this.#state;

  getServerSnapshot = (): MeteroidState => SERVER_STATE;

  subscribe = (listener: () => void): (() => void) => {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  };

  /** Loads the entitlements again; concurrent calls share one request. */
  refresh(): Promise<void> {
    if (!this.tokens) return Promise.resolve();
    this.#loading ??= (async () => {
      this.#set({ ...this.#state, status: this.#state.entitlements ? "ready" : "loading" });
      try {
        const entitlements = await this.use(Entitlements).snapshot();
        this.#set({ status: "ready", entitlements });
      } catch (error) {
        this.#set({ ...this.#state, status: "error", error });
        throw error;
      } finally {
        this.#loading = undefined;
      }
    })();
    return this.#loading;
  }

  /** The feature (code or id) as the last snapshot answers it. */
  check(feature: string): FeatureAccess {
    const entitlement = this.#state.entitlements?.entitlements.find(
      (e) => e.feature.code === feature || e.feature.id === feature,
    );
    return access(feature, entitlement);
  }

  destroy(): void {
    this.#detach?.();
    this.#listeners.clear();
  }

  #set(state: MeteroidState): void {
    this.#state = state;
    for (const listener of this.#listeners) listener();
  }

  /** Sends each request to the token's `api_url` when no `apiUrl` was given. */
  #fetch(base: typeof fetch | undefined): typeof fetch {
    const send: typeof fetch = (input, init) => (base ?? globalThis.fetch)(input, init);
    if (this.options.apiUrl || !this.options.getToken) return send;
    return async (input, init) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      const target = await this.apiUrl();
      if (target !== DEFAULT_API_URL && url.startsWith(DEFAULT_API_URL)) {
        return send(target.replace(/\/+$/, "") + url.slice(DEFAULT_API_URL.length), init);
      }
      return send(input, init);
    };
  }

  #attachFocus(): void {
    const target = globalThis as { addEventListener?: Window["addEventListener"]; removeEventListener?: Window["removeEventListener"] };
    if (typeof target.addEventListener !== "function") return;
    const onFocus = () => {
      const now = Date.now();
      if (now - this.#lastFocus < FOCUS_THROTTLE_MS) return;
      this.#lastFocus = now;
      void this.refresh().catch(() => undefined);
    };
    target.addEventListener("focus", onFocus);
    this.#detach = () => target.removeEventListener?.("focus", onFocus);
  }
}

const SERVER_STATE: MeteroidState = { status: "idle" };

function access(feature: string, entitlement: CustomerEntitlement | undefined): FeatureAccess {
  const value = entitlement?.value;
  const primary = entitlement?.levels.find((level) => level.primary);
  const base: FeatureAccess = { feature, allowed: false, entitlement };
  if (!value || value.type === "off") return base;
  if (value.type === "limit") {
    const used = primary?.used;
    const remaining = primary?.remaining;
    const allowed = remaining !== undefined ? Number(remaining) > 0 : used === undefined || Number(used) < Number(value.limit);
    return { ...base, allowed, used, limit: value.limit, remaining };
  }
  return { ...base, allowed: true };
}

export function createMeteroid(options: MeteroidOptions): Meteroid {
  return new Meteroid(options);
}
