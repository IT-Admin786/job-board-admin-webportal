export const PHONE_CODE_REGEX = /^\+?[1-9]\d{0,3}$/;
export const ISO_ALPHA_REGEX = /^[A-Za-z]+$/;
export const NAME_REGEX = /^[a-zA-Z\u00C0-\u024F\s'-]+$/;
export const TIMEZONE_REGEX =
  /^(?:Z|UTC|GMT|[A-Za-z]{3,4}|(?:UTC|GMT)?[+-]\d{1,2}(?::?\d{2})?|[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+)+)$/;
export const TIMEZONE_OFFSET_REGEX =
  /^(?:(?:UTC|GMT)?[+-]\d{2}:?\d{2}|UTC|GMT)$/i;
export const STATE_CODE_REGEX = /^[A-Za-z0-9_-]+$/;
