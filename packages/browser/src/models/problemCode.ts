// this file is @generated
import { decodeString } from "../decode.js";
/**
 * What went wrong. New codes may be added without a new `Meteroid-Version`: read a code you do
 * not know by its HTTP status.
 *
 * - `invalid_request`: 400. The request could not be read: malformed JSON, a wrong type, an unknown parameter value.
 * - `validation_failed`: 422. The request was read but a field or parameter is refused: see `errors`.
 * - `not_expressible`: 422. The model cannot express what was asked (a flat price on seats, arrears seats…); `errors` names the field.
 * - `not_found`: 404. The resource, or one the request names, does not exist.
 * - `code_taken`: 409. The `code` or `external_id` is used by another resource of the same kind.
 * - `already_exists`: 409. The resource already exists.
 * - `conflict`: 409. The resource's state refuses the change: read `detail`.
 * - `invoice_not_draft`: 409. Only a draft takes this; the invoice is issued, paid, void or written off. Correct an issued invoice with a credit note.
 * - `invoice_not_finalized`: 409. Only an issued invoice takes this: finalize the draft first.
 * - `customer_has_live_subscriptions`: 409. The customer has an active, trialing or pending subscription: cancel it before archiving the customer.
 * - `subscription_ended`: 409. The subscription is cancelled, completed or aborted: it takes no more changes.
 * - `subscription_change_pending`: 409. A change is already scheduled, or a plan change awaits payment: revoke it, or let its checkout complete or expire.
 * - `plan_not_published`: 409. The plan has no published version, or the version asked is its draft: publish it (`POST /api/v2/plans/{id_or_code}/draft/publish`).
 * - `no_draft`: 409. The plan has no draft.
 * - `resource_required`: 422. The feature applies per resource and the request names none.
 * - `stale_set`: 409. The count `set` is older than the operations kept: later adds are unknown.
 * - `key_taken`: 409. A resource type's key is held by another type.
 * - `resource_limit_reached`: 409. The customer holds as many stored resources of the type as allowed.
 * - `credit_rule_disagreement`: 422. Features counted from one credit unit choose alike what usage past zero in the unit does: the request's choice is not another feature's.
 * - `credit_overage_unpriced`: 422. Usage past zero in a credit unit would be invoiced at no money: it has no overage price and the credit unit no value in its currency. Set either, or deny access at zero.
 * - `credit_deny_needs_enterprise`: 422. Deny access at zero on a limit counted from credits needs the Enterprise edition.
 * - `when_refused`: 422. The change cannot take effect at `when`: an immediate downgrade, a date where only now or the period's end are allowed…
 * - `payment_declined`: 402. The provider declined the charge; nothing was charged. `detail` says why, fit to show the customer. The same payment method fails again: ask for another.
 * - `idempotency_key_reused`: 422. The `Idempotency-Key` was used with another request: use a new key.
 * - `idempotency_request_in_progress`: 409. The first request with this `Idempotency-Key` is still running: retry shortly.
 * - `idempotency_response_lost`: 409. The first request with this `Idempotency-Key` was applied but its response was lost. Read the resource for its result.
 * - `idempotency_response_not_kept`: 409. The first request with this `Idempotency-Key` was applied, but its response was not kept: it held a secret, or was larger than 512 KB. Read the resource by the problem's `id` (a secret has a read of its own); it never runs again.
 * - `idempotency_key_required`: 400. The operation moves money and requires an `Idempotency-Key`.
 * - `unsupported_version`: 400. `Meteroid-Version` is not a date from the first version to the latest.
 * - `unauthorized`: 401. The API key is missing, unknown or revoked.
 * - `token_expired`: 401. The client API's customer token is genuine but expired: mint another.
 * - `forbidden`: 403. The credentials may not do this: a scope, delegated access, an express organization.
 * - `feature_not_available`: 403. The feature is not in the organization's plan or edition, or is turned off.
 * - `rate_limited`: 429. Too many requests: retry after `Retry-After`.
 * - `payload_too_large`: 413. The request body is too large.
 * - `method_not_allowed`: 405. The path does not take this method.
 * - `unsupported_media_type`: 415. The body's `Content-Type` is not one the operation takes.
 * - `unavailable`: 503. A service the request needs is unavailable: retry later.
 * - `not_implemented`: 501. Not implemented in this deployment.
 * - `internal_error`: 500. Something failed on Meteroid's side: quote the `request_id` to support.
 * - `written_not_read_back`: 500. The write was made, but reading its result back failed: read the resource by the problem's `id` (when the write named one); a retry with the same `Idempotency-Key` answers this again and never writes twice.
 */
export const ProblemCode = {
  /** 400. The request could not be read: malformed JSON, a wrong type, an unknown parameter value. */
  InvalidRequest: "invalid_request",
  /** 422. The request was read but a field or parameter is refused: see `errors`. */
  ValidationFailed: "validation_failed",
  /** 422. The model cannot express what was asked (a flat price on seats, arrears seats…); `errors` names the field. */
  NotExpressible: "not_expressible",
  /** 404. The resource, or one the request names, does not exist. */
  NotFound: "not_found",
  /** 409. The `code` or `external_id` is used by another resource of the same kind. */
  CodeTaken: "code_taken",
  /** 409. The resource already exists. */
  AlreadyExists: "already_exists",
  /** 409. The resource's state refuses the change: read `detail`. */
  Conflict: "conflict",
  /** 409. Only a draft takes this; the invoice is issued, paid, void or written off. Correct an issued invoice with a credit note. */
  InvoiceNotDraft: "invoice_not_draft",
  /** 409. Only an issued invoice takes this: finalize the draft first. */
  InvoiceNotFinalized: "invoice_not_finalized",
  /** 409. The customer has an active, trialing or pending subscription: cancel it before archiving the customer. */
  CustomerHasLiveSubscriptions: "customer_has_live_subscriptions",
  /** 409. The subscription is cancelled, completed or aborted: it takes no more changes. */
  SubscriptionEnded: "subscription_ended",
  /** 409. A change is already scheduled, or a plan change awaits payment: revoke it, or let its checkout complete or expire. */
  SubscriptionChangePending: "subscription_change_pending",
  /** 409. The plan has no published version, or the version asked is its draft: publish it (`POST /api/v2/plans/{id_or_code}/draft/publish`). */
  PlanNotPublished: "plan_not_published",
  /** 409. The plan has no draft. */
  NoDraft: "no_draft",
  /** 422. The feature applies per resource and the request names none. */
  ResourceRequired: "resource_required",
  /** 409. The count `set` is older than the operations kept: later adds are unknown. */
  StaleSet: "stale_set",
  /** 409. A resource type's key is held by another type. */
  KeyTaken: "key_taken",
  /** 409. The customer holds as many stored resources of the type as allowed. */
  ResourceLimitReached: "resource_limit_reached",
  /** 422. Features counted from one credit unit choose alike what usage past zero in the unit does: the request's choice is not another feature's. */
  CreditRuleDisagreement: "credit_rule_disagreement",
  /** 422. Usage past zero in a credit unit would be invoiced at no money: it has no overage price and the credit unit no value in its currency. Set either, or deny access at zero. */
  CreditOverageUnpriced: "credit_overage_unpriced",
  /** 422. Deny access at zero on a limit counted from credits needs the Enterprise edition. */
  CreditDenyNeedsEnterprise: "credit_deny_needs_enterprise",
  /** 422. The change cannot take effect at `when`: an immediate downgrade, a date where only now or the period's end are allowed… */
  WhenRefused: "when_refused",
  /** 402. The provider declined the charge; nothing was charged. `detail` says why, fit to show the customer. The same payment method fails again: ask for another. */
  PaymentDeclined: "payment_declined",
  /** 422. The `Idempotency-Key` was used with another request: use a new key. */
  IdempotencyKeyReused: "idempotency_key_reused",
  /** 409. The first request with this `Idempotency-Key` is still running: retry shortly. */
  IdempotencyRequestInProgress: "idempotency_request_in_progress",
  /** 409. The first request with this `Idempotency-Key` was applied but its response was lost. Read the resource for its result. */
  IdempotencyResponseLost: "idempotency_response_lost",
  /** 409. The first request with this `Idempotency-Key` was applied, but its response was not kept: it held a secret, or was larger than 512 KB. Read the resource by the problem's `id` (a secret has a read of its own); it never runs again. */
  IdempotencyResponseNotKept: "idempotency_response_not_kept",
  /** 400. The operation moves money and requires an `Idempotency-Key`. */
  IdempotencyKeyRequired: "idempotency_key_required",
  /** 400. `Meteroid-Version` is not a date from the first version to the latest. */
  UnsupportedVersion: "unsupported_version",
  /** 401. The API key is missing, unknown or revoked. */
  Unauthorized: "unauthorized",
  /** 401. The client API's customer token is genuine but expired: mint another. */
  TokenExpired: "token_expired",
  /** 403. The credentials may not do this: a scope, delegated access, an express organization. */
  Forbidden: "forbidden",
  /** 403. The feature is not in the organization's plan or edition, or is turned off. */
  FeatureNotAvailable: "feature_not_available",
  /** 429. Too many requests: retry after `Retry-After`. */
  RateLimited: "rate_limited",
  /** 413. The request body is too large. */
  PayloadTooLarge: "payload_too_large",
  /** 405. The path does not take this method. */
  MethodNotAllowed: "method_not_allowed",
  /** 415. The body's `Content-Type` is not one the operation takes. */
  UnsupportedMediaType: "unsupported_media_type",
  /** 503. A service the request needs is unavailable: retry later. */
  Unavailable: "unavailable",
  /** 501. Not implemented in this deployment. */
  NotImplemented: "not_implemented",
  /** 500. Something failed on Meteroid's side: quote the `request_id` to support. */
  InternalError: "internal_error",
  /** 500. The write was made, but reading its result back failed: read the resource by the problem's `id` (when the write named one); a retry with the same `Idempotency-Key` answers this again and never writes twice. */
  WrittenNotReadBack: "written_not_read_back",
} as const;
export type ProblemCode = (typeof ProblemCode)[keyof typeof ProblemCode] | (string & {});

/** Converts `ProblemCode` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProblemCodeSerializer = {
  parse(json: any, path = "$"): ProblemCode {
    return decodeString(json, path);
  },

  serialize(value: ProblemCode): any {
    return value;
  },
};
