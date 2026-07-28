import {
  COUNTRY_NAME_MAX_LENGTH,
  CURRENCY_CODE_LENGTH,
  ISO2_LENGTH,
  ISO3_LENGTH,
  STATE_CODE_MAX_LENGTH,
  STATE_NAME_MAX_LENGTH,
} from "@/lib/constants";
import { isValidTimeZone } from "@/lib/utils";
import { z } from "zod";
import {
  COUNTRY_NAME_REGEX,
  ISO_ALPHA_REGEX,
  PHONE_CODE_REGEX,
  STATE_CODE_REGEX,
  STATE_NAME_REGEX,
  TIMEZONE_REGEX,
} from "./regex";

interface SchemaOptions {
  required?: boolean;
  customMessage?: string;
}

/**
 * Validates Country Name
 * Supports international letters, spaces, hyphens, and apostrophes.
 */
export const countryNameSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .max(
      COUNTRY_NAME_MAX_LENGTH,
      `Country Name cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`,
    );

  if (!isRequired) {
    return base
      .regex(COUNTRY_NAME_REGEX, "Country Name contains invalid characters.")
      .optional()
      .or(z.literal(""));
  }

  return base
    .min(1, options?.customMessage || "Country Name is required.")
    .regex(COUNTRY_NAME_REGEX, "Country Name contains invalid characters.");
};

/**
 * Validates E.164-compliant Dialing / Phone Country Codes
 * Example: "+1", "+91", "+351"
 */
export const phoneCodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z.string().trim();

  if (!isRequired) {
    return base
      .regex(PHONE_CODE_REGEX, "Invalid phone code format (e.g., +1, +91).")
      .optional()
      .or(z.literal(""));
  }

  return base
    .min(1, options?.customMessage || "Phone Code is required.")
    .regex(PHONE_CODE_REGEX, "Invalid phone code format (e.g., +1, +91).");
};

/**
 * Validates ISO 3166-1 alpha-2 Code
 * Example: "US", "IN", "GB"
 */
export const iso2CodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z.string().trim().toUpperCase();

  if (!isRequired) {
    return base
      .length(
        ISO2_LENGTH,
        `ISO2 Code must be exactly ${ISO2_LENGTH} characters.`,
      )
      .regex(ISO_ALPHA_REGEX, "ISO2 Code must contain letters only.")
      .optional()
      .or(z.literal(""));
  }

  return base
    .min(1, options?.customMessage || "ISO2 Code is required.")
    .length(ISO2_LENGTH, `ISO2 Code must be exactly ${ISO2_LENGTH} characters.`)
    .regex(ISO_ALPHA_REGEX, "ISO2 Code must contain letters only.");
};

/**
 * Validates ISO 3166-1 alpha-3 Code
 * Example: "USA", "IND", "GBR"
 */
export const iso3CodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z.string().trim().toUpperCase();

  if (!isRequired) {
    return base
      .length(
        ISO3_LENGTH,
        `ISO3 Code must be exactly ${ISO3_LENGTH} characters.`,
      )
      .regex(ISO_ALPHA_REGEX, "ISO3 Code must contain letters only.")
      .optional()
      .or(z.literal(""));
  }

  return base
    .min(1, options?.customMessage || "ISO3 Code is required.")
    .length(ISO3_LENGTH, `ISO3 Code must be exactly ${ISO3_LENGTH} characters.`)
    .regex(ISO_ALPHA_REGEX, "ISO3 Code must contain letters only.");
};

/**
 * Validates ISO 4217 Currency Code
 * Example: "USD", "EUR", "INR"
 */
export const currencyCodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z.string().trim().toUpperCase();

  if (!isRequired) {
    return base
      .length(
        CURRENCY_CODE_LENGTH,
        `Currency Code must be exactly ${CURRENCY_CODE_LENGTH} characters.`,
      )
      .regex(ISO_ALPHA_REGEX, "Currency Code must contain letters only.")
      .optional()
      .or(z.literal(""));
  }

  return base
    .min(1, options?.customMessage || "Currency Code is required.")
    .length(
      CURRENCY_CODE_LENGTH,
      `Currency Code must be exactly ${CURRENCY_CODE_LENGTH} characters.`,
    )
    .regex(ISO_ALPHA_REGEX, "Currency Code must contain letters only.");
};

/**
 * Validates Time Zone Format
 * Accepts IANA database format ("America/New_York") or Offset format ("UTC+05:30")
 */
export const timeZoneSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z.string().trim();

  const timeZoneRefine = (schema: z.ZodString) =>
    schema.refine(
      (val) => {
        if (!val) return true; // Allow empty value to be handled by min/optional checks
        if (!TIMEZONE_REGEX.test(val)) return false;
        if (val.includes("/")) {
          return isValidTimeZone(val);
        }
        return true;
      },
      {
        message: "Invalid or unsupported time zone.",
      },
    );

  if (!isRequired) {
    return timeZoneRefine(base).optional().or(z.literal(""));
  }

  return timeZoneRefine(
    base.min(1, options?.customMessage || "Time Zone is required."),
  );
};

/**
 * Validates State Name
 * Examples: "California", "New York", "Île-de-France"
 */
export const stateNameSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .max(
      STATE_NAME_MAX_LENGTH,
      `State Name cannot exceed ${STATE_NAME_MAX_LENGTH} characters.`,
    );

  if (!isRequired) {
    return base
      .regex(STATE_NAME_REGEX, "State Name contains invalid characters.")
      .optional()
      .or(z.literal(""));
  }

  return base
    .min(1, options?.customMessage || "State Name is required.")
    .regex(STATE_NAME_REGEX, "State Name contains invalid characters.");
};

/**
 * Validates State Code
 * Examples: "NY", "CA", "ON", "MH"
 */
export const stateCodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .toUpperCase()
    .max(
      STATE_CODE_MAX_LENGTH,
      `State Code cannot exceed ${STATE_CODE_MAX_LENGTH} characters.`,
    );

  if (!isRequired) {
    return base
      .regex(
        STATE_CODE_REGEX,
        "State Code can only contain letters, numbers, hyphens, and underscores.",
      )
      .optional()
      .or(z.literal(""));
  }

  return base
    .min(1, options?.customMessage || "State Code is required.")
    .regex(
      STATE_CODE_REGEX,
      "State Code can only contain letters, numbers, hyphens, and underscores.",
    );
};

/**
 * Validates Country ID (UUID / Mongo Object ID / CUID / Numeric String)
 */
export const countryIdSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z.string().trim();

  if (!isRequired) return base.optional().or(z.literal(""));

  return base.min(1, options?.customMessage || "Country ID is required.");
};
