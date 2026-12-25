// The heavendata API names the error in every refusal with an address on this site,
// https://docs.heavendata.com/en/api/errors/<type>. All of them lead to one place:
// the Errors section of the API reference.
export const API_ERRORS_URL = 'https://api.heavendata.app/#description/errors';

// GitHub Pages has no rule for a whole path, so two things answer an address:
//   - a type listed here gets a redirect page of its own, which answers 200 and
//     works without JavaScript (a link checker, an AI client reading the address);
//   - any other type gets the script in src/content/docs/404.md, so a type added
//     later works in a browser without a change here.
// A type is never renamed or removed, so never remove one from this list. The Errors
// section's own table lists them all.
export const API_ERROR_TYPES = [
  'authentication-required',
  'scope-missing',
  'account-deletion',
  'permission-missing',
  'too-many-requests',
  'service-unavailable',
  'not-found',
  'request-not-valid',
  'cursor-not-valid',
  'more-than-one-match',
  'path-not-found',
  'method-not-allowed',
  'unsupported-media-type',
  'internal-server-error',
  'concurrent-change',
  'precondition-failed',
  'in-use',
  'idempotency-key-reused',
  'request-in-progress',
  'content-too-large',
  'request-timeout',
  'value-taken',
  'deleted',
  'not-runnable',
  'kind-not-offered',
  'kind-change',
  'query-time-limit-exceeded',
  'already-exists',
  'gone',
  'user-required',
  'belongs-to-another-user',
];
