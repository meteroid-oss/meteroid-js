import { createMeteroid, type GetToken, type Meteroid, type MeteroidOptions } from "@meteroid/browser";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const MeteroidContext = createContext<Meteroid | null>(null);

export type MeteroidProviderProps = Omit<MeteroidOptions, "getToken"> & {
  /** Fetches a customer token from your backend; held in a ref, so an inline arrow is fine. */
  getToken?: GetToken | undefined;
  /** Who is signed in: a new key (a sign-out, another organization) starts a new client. */
  customerKey?: string | undefined;
  /** A client you created, instead of the options. */
  client?: Meteroid | undefined;
  children?: ReactNode;
};

export function MeteroidProvider({ client, getToken, customerKey, children, ...options }: MeteroidProviderProps) {
  const getTokenRef = useRef(getToken);
  getTokenRef.current = getToken;
  const hasCustomer = getToken !== undefined;
  const [meteroid, setMeteroid] = useState<Meteroid | null>(client ?? null);

  useEffect(() => {
    if (client) {
      setMeteroid(client);
      return;
    }
    const created = createMeteroid({
      ...options,
      getToken: hasCustomer ? () => getTokenRef.current!() : undefined,
    });
    setMeteroid(created);
    return () => created.destroy();
    // The options are read once per customer, as `customerKey` names it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client, customerKey, hasCustomer, options.publishableKey, options.apiUrl, options.portalUrl]);

  return <MeteroidContext.Provider value={meteroid}>{children}</MeteroidContext.Provider>;
}

/** The client of the nearest `MeteroidProvider`: `null` outside one, or until it is created. */
export function useMeteroid(): Meteroid | null {
  return useContext(MeteroidContext);
}
