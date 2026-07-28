export const PHONE_CODE_REGEX = /^\+?[1-9]\d{0,3}$/;
export const ISO_ALPHA_REGEX = /^[A-Za-z]+$/;
// Supports international accents, spaces, hyphens, and apostrophes (e.g., "Côte d'Ivoire")
export const COUNTRY_NAME_REGEX = /^[a-zA-Z\u00C0-\u024F\s'-]+$/;
// Supports standard IANA formats (e.g., "Asia/Kolkata") or fixed offsets (e.g., "UTC+05:30", "GMT-5")
export const TIMEZONE_REGEX =
  /^(?:Z|UTC|GMT|[A-Za-z]{3,4}|(?:UTC|GMT)?[+-]\d{1,2}(?::?\d{2})?|[A-Za-z_]+(?:\/[A-Za-z0-9_+-]+)+)$/;

export const STATE_NAME_REGEX = /^[a-zA-Z\u00C0-\u024F\s'-]+$/;
// Supports alphanumeric uppercase codes (e.g., "NY", "CA", "ON", "IN-MH")
export const STATE_CODE_REGEX = /^[A-Za-z0-9_-]+$/;
