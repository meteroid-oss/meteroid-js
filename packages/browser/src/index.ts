// this file is @generated
import { CancellationFlow } from "./api/cancellationFlow.js";
import { Customer } from "./api/customer.js";
import { Entitlements } from "./api/entitlements.js";
import { FeatureRequests } from "./api/featureRequests.js";
import { Invoices } from "./api/invoices.js";
import { PaymentMethods } from "./api/paymentMethods.js";
import { PlanChanges } from "./api/planChanges.js";
import { PricingPages } from "./api/pricingPages.js";
import { Subscriptions } from "./api/subscriptions.js";
import { Usage } from "./api/usage.js";
import { Wallets } from "./api/wallets.js";
import type { Security, SecurityScheme } from "./auth.js";
import type { Middleware } from "./middleware.js";
import { readEnv, type MeteroidClientRequestContext } from "./request.js";
import {
  MeteroidClientError,
  APIError,
  BadRequestError,
  AuthenticationError,
  PermissionDeniedError,
  NotFoundError,
  ConflictError,
  UnprocessableEntityError,
  RateLimitError,
  InternalServerError,
  APIConnectionError,
  APIConnectionTimeoutError,
  APIUserAbortError,
  APIDecodeError,
} from "./apiErrors.js";
import { ProblemSerializer } from "./models/problem.js";

export {
  MeteroidClientError,
  APIError,
  BadRequestError,
  AuthenticationError,
  PermissionDeniedError,
  NotFoundError,
  ConflictError,
  UnprocessableEntityError,
  RateLimitError,
  InternalServerError,
  APIConnectionError,
  APIConnectionTimeoutError,
  APIUserAbortError,
  APIDecodeError,
} from "./apiErrors.js";
/** The error bodies the API declares, `APIError.error` once parsed. */
export type MeteroidClientErrorBody = import("./models/problem.js").Problem;
export type { Middleware } from "./middleware.js";
export type { TokenRequest } from "./auth.js";
export { parseJson, stringifyJson } from "./json.js";
export { expandableId } from "./unions.js";
export {
  LIB_VERSION,
  type RequestOptions,
  type MeteroidClientRequestContext,
} from "./request.js";
export { APIPromise } from "./apiPromise.js";
export { Page, PagePromise } from "./pagination.js";
export { BinaryResponse, EventStream, Stream } from "./streaming.js";
export type { WithResponse } from "./apiPromise.js";
export * from "./meteroid.js";
export * from "./embed.js";
export * from "./models/index.js";
export type { SseEvent, Upload, UploadBody } from "./streaming.js";

export { CancellationFlow } from "./api/cancellationFlow.js";
export { Customer } from "./api/customer.js";
export { Entitlements } from "./api/entitlements.js";
export type { EntitlementsSnapshotOptions } from "./api/entitlements.js";
export type { EntitlementsCheckByQueryOptions } from "./api/entitlements.js";
export { FeatureRequests } from "./api/featureRequests.js";
export { Invoices } from "./api/invoices.js";
export type { InvoicesListOptions } from "./api/invoices.js";
export { PaymentMethods } from "./api/paymentMethods.js";
export type { PaymentMethodsListOptions } from "./api/paymentMethods.js";
export { PlanChanges } from "./api/planChanges.js";
export { PricingPages } from "./api/pricingPages.js";
export type { PricingPagesRetrieveDefaultOptions } from "./api/pricingPages.js";
export type { PricingPagesRetrieveOptions } from "./api/pricingPages.js";
export { Subscriptions } from "./api/subscriptions.js";
export type { SubscriptionsListOptions } from "./api/subscriptions.js";
export { Usage } from "./api/usage.js";
export type { UsageRetrieveOptions } from "./api/usage.js";
export { Wallets } from "./api/wallets.js";

export type MeteroidClientOptions = {
  /**
   * The API key or bearer token sent with every request. Defaults to the `METEROID_CLIENT_API_KEY` environment variable.
   */
  apiKey?: string | null | undefined;
  /**
   * The API server URL. Defaults to the `METEROID_CLIENT_BASE_URL` environment variable, then
   * `https://api.meteroid.com`.
   */
  baseURL?: string | null | undefined;
  /**
   * Time in milliseconds to wait for each attempt to get a response. Default:
   * 60000 (60 seconds); `Infinity` waits forever.
   */
  timeout?: number | undefined;
  /**
   * How many times a failed request is retried: connection errors, timeouts, 408, 429
   * and 5xx responses. Default: 2, or the length of `retryScheduleInMs`.
   */
  maxRetries?: number | undefined;
  /** Headers sent with every request; `null` removes a header the SDK sets. */
  defaultHeaders?: Record<string, string | null | undefined> | undefined;
  /** Query parameters sent with every request. */
  defaultQuery?: Record<string, string | undefined> | undefined;
  /** Custom fetch implementation, for tests or non-standard runtimes. */
  fetch?: typeof fetch | undefined;
  /** Wraps every HTTP attempt: caching, logging, custom headers. */
  middleware?: Middleware[] | undefined;
  /** Write a one-line summary of every request and response to stderr. */
  debug?: boolean | undefined;
  /** Delays in milliseconds before each retry, instead of the default backoff. */
  retryScheduleInMs?: number[] | undefined;
  /**
   * Called before each request for a fresh bearer token, e.g. an OAuth2 access
   * token; once more with `rejected` when the API answers `401` to it, to give a
   * renewed one. Takes precedence over `apiKey`.
   */
  tokenProvider?:
    | ((request: import("./auth.js").TokenRequest) => string | Promise<string>)
    | undefined;
};

const DEFAULT_BASE_URL = "https://api.meteroid.com";
const DEFAULT_TIMEOUT_MS = 60000;

const AUTH: { schemes: Record<string, SecurityScheme>; security: Security } = {
  schemes: {
    customer_token: { kind: "bearer" },
    publishable_key: { kind: "bearer" },
  },
  security: [["customer_token"]],
}; /**
 * The request context a resource takes, from the client's options: `new Resource(context)` reaches
 * one API without bundling the others. Reads the API key from `METEROID_CLIENT_API_KEY` and the
 * base URL from `METEROID_CLIENT_BASE_URL` unless `options` sets them.
 */
export function createMeteroidClientContext(
  options: MeteroidClientOptions = {}
): MeteroidClientRequestContext {
  const token = options.apiKey ?? readEnv("METEROID_CLIENT_API_KEY");
  const baseUrl =
    options.baseURL ?? readEnv("METEROID_CLIENT_BASE_URL") ?? DEFAULT_BASE_URL;
  const headers = Object.keys(options.defaultHeaders ?? {}).map((name) =>
    name.toLowerCase()
  );
  if (
    token === undefined &&
    options.tokenProvider === undefined &&
    !headers.includes("authorization")
  ) {
    throw new MeteroidClientError(
      "Missing API key: pass the `apiKey` option or set the `METEROID_CLIENT_API_KEY` environment variable."
    );
  }
  const ctx: MeteroidClientRequestContext = {
    auth: AUTH,
    token,
    tokenProvider: options.tokenProvider,

    baseUrl: baseUrl.replace(/\/+$/, ""),
    timeout: options.timeout ?? DEFAULT_TIMEOUT_MS,
    parseError: ProblemSerializer.parse,
    debug: options.debug,
    fetch: options.fetch,
    middleware: options.middleware,
    retryScheduleInMs: options.retryScheduleInMs,
    maxRetries: options.maxRetries,
    defaultHeaders: options.defaultHeaders,
    defaultQuery: options.defaultQuery,
  };
  return ctx;
}

/**
 * Meteroid client API, for browsers.
 *
 * @example
 * ```typescript
 * const meteroidClient = new MeteroidClient({ apiKey: "your-api-key" });
 *
 * // Access the generated resources through the client.
 * ```
 */
export class MeteroidClient {
  static readonly MeteroidClientError = MeteroidClientError;
  static readonly APIError = APIError;
  static readonly BadRequestError = BadRequestError;
  static readonly AuthenticationError = AuthenticationError;
  static readonly PermissionDeniedError = PermissionDeniedError;
  static readonly NotFoundError = NotFoundError;
  static readonly ConflictError = ConflictError;
  static readonly UnprocessableEntityError = UnprocessableEntityError;
  static readonly RateLimitError = RateLimitError;
  static readonly InternalServerError = InternalServerError;
  static readonly APIConnectionError = APIConnectionError;
  static readonly APIConnectionTimeoutError = APIConnectionTimeoutError;
  static readonly APIUserAbortError = APIUserAbortError;
  static readonly APIDecodeError = APIDecodeError;

  private readonly requestCtx: MeteroidClientRequestContext;
  readonly #options: MeteroidClientOptions;
  private _cancellationFlow?: CancellationFlow;
  private _customer?: Customer;
  private _entitlements?: Entitlements;
  private _featureRequests?: FeatureRequests;
  private _invoices?: Invoices;
  private _paymentMethods?: PaymentMethods;
  private _planChanges?: PlanChanges;
  private _pricingPages?: PricingPages;
  private _subscriptions?: Subscriptions;
  private _usage?: Usage;
  private _wallets?: Wallets;

  /**
   * Reads the API key from `METEROID_CLIENT_API_KEY` and the base URL from `METEROID_CLIENT_BASE_URL`
   * unless `options` sets them.
   */
  public constructor(options: MeteroidClientOptions = {}) {
    this.#options = options;
    this.requestCtx = createMeteroidClientContext(options);
  }

  /** A client with the options of this one, `options` overriding them. */
  public withOptions(options: Partial<MeteroidClientOptions>): MeteroidClient {
    return new MeteroidClient({ ...this.#options, ...options });
  }

  /** The cancellation flow API. */
  public get cancellationFlow(): CancellationFlow {
    this._cancellationFlow ??= new CancellationFlow(this.requestCtx);
    return this._cancellationFlow;
  }

  /** The customer API. */
  public get customer(): Customer {
    this._customer ??= new Customer(this.requestCtx);
    return this._customer;
  }

  /** The entitlements API. */
  public get entitlements(): Entitlements {
    this._entitlements ??= new Entitlements(this.requestCtx);
    return this._entitlements;
  }

  /** The feature requests API. */
  public get featureRequests(): FeatureRequests {
    this._featureRequests ??= new FeatureRequests(this.requestCtx);
    return this._featureRequests;
  }

  /** The invoices API. */
  public get invoices(): Invoices {
    this._invoices ??= new Invoices(this.requestCtx);
    return this._invoices;
  }

  /** The payment methods API. */
  public get paymentMethods(): PaymentMethods {
    this._paymentMethods ??= new PaymentMethods(this.requestCtx);
    return this._paymentMethods;
  }

  /** The plan changes API. */
  public get planChanges(): PlanChanges {
    this._planChanges ??= new PlanChanges(this.requestCtx);
    return this._planChanges;
  }

  /** The pricing pages API. */
  public get pricingPages(): PricingPages {
    this._pricingPages ??= new PricingPages(this.requestCtx);
    return this._pricingPages;
  }

  /** The subscriptions API. */
  public get subscriptions(): Subscriptions {
    this._subscriptions ??= new Subscriptions(this.requestCtx);
    return this._subscriptions;
  }

  /** The usage API. */
  public get usage(): Usage {
    this._usage ??= new Usage(this.requestCtx);
    return this._usage;
  }

  /** The wallets API. */
  public get wallets(): Wallets {
    this._wallets ??= new Wallets(this.requestCtx);
    return this._wallets;
  }
}

export default MeteroidClient;
