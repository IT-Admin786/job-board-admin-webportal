import { z } from "zod";

import {
  COUNTRY_NAME_MAX_LENGTH,
  MOBILE_NUMBER_REGEX,
  NAME_REGEX,
  PASSWORD_LOWERCASE_REGEX,
  PASSWORD_NO_SPACE_REGEX,
  PASSWORD_NUMBER_REGEX,
  PASSWORD_SPECIAL_CHAR_REGEX,
  PASSWORD_UPPERCASE_REGEX,
  PHONE_CODE_REGEX,
} from "@/lib/constants";
import {
  CommonSchemaOptions,
  CommonSchemaOptionsOptional,
  CommonSchemaOptionsRequired,
} from "@/lib/types";
import { getSchemaFieldName, stripHtml } from "@/lib/utils";

export function stringSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);
  return z.string(`${fieldName} is invalid`).trim();
}

/**
 * Validates a Name field
 */
export function nameSchema(options?: CommonSchemaOptionsRequired): z.ZodString;
export function nameSchema(
  options?: CommonSchemaOptionsOptional,
): z.ZodOptional<z.ZodNullable<z.ZodString>>;
export function nameSchema(options?: CommonSchemaOptions) {
  const isRequired = options?.required ?? true;
  const fieldName = getSchemaFieldName(options?.name);
  const pattern = options?.regex ?? NAME_REGEX;
  let base: z.ZodOptional | z.ZodString = z.string().trim();

  if (isRequired) {
    base = base.min(1, `${fieldName} is required.`);
  }

  base = base
    .max(
      COUNTRY_NAME_MAX_LENGTH,
      `${fieldName} cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`,
    )
    .regex(pattern, `${fieldName} contains invalid characters.`);

  if (!isRequired) {
    return base.nullish();
  }

  return base;
}

export function htmlSchema(options?: CommonSchemaOptions): z.ZodString;
export function htmlSchema(
  options: CommonSchemaOptions,
): z.ZodOptional<z.ZodNullable<z.ZodString>>;
export function htmlSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);
  const baseSchema = z.string();

  if (!options?.required) {
    return baseSchema.nullish();
  } else {
    return baseSchema.refine(
      (value) => stripHtml(value).length > 0,
      `${fieldName} is required`,
    );
  }
}

export function dateSchema(
  options?: CommonSchemaOptionsRequired,
): z.ZodCoercedDate;
export function dateSchema(
  options?: CommonSchemaOptionsOptional,
): z.ZodOptional<z.ZodNullable<z.ZodCoercedDate>>;
export function dateSchema(options?: CommonSchemaOptions) {
  const isRequired = options?.required ?? true;
  const fieldName = getSchemaFieldName(options?.name);
  const base = z.coerce.date(`${fieldName} is required`);

  if (!isRequired) {
    return base.nullish();
  } else {
    return base;
  }
}

/**
 * Validates a date kept as a "yyyy-MM-dd" string, so it never shifts with
 * the browser's time zone the way a coerced Date does
 */
export function dateStringSchema(
  options?: CommonSchemaOptionsRequired,
): z.ZodISODate;
export function dateStringSchema(
  options?: CommonSchemaOptionsOptional,
): z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
export function dateStringSchema(options?: CommonSchemaOptions) {
  const isRequired = options?.required ?? true;
  const fieldName = getSchemaFieldName(options?.name);
  const base = z.iso.date(`${fieldName} is required`);

  if (!isRequired) {
    return base.nullish();
  } else {
    return base;
  }
}

/**
 * Validates an ID field
 */
export function idSchema(options?: CommonSchemaOptionsRequired): z.ZodUUID;

export function idSchema(
  options: CommonSchemaOptionsOptional,
): z.ZodOptional<z.ZodNullable<z.ZodUUID>>;

export function idSchema(options?: CommonSchemaOptions) {
  const isRequired = options?.required ?? true;
  const fieldName = getSchemaFieldName(options?.name);

  const base = z.uuid(`Enter a valid ${fieldName}`).trim();

  if (!isRequired) {
    return base.nullish();
  } else {
    return base;
  }
}

export const phoneCodeSchema = (options?: CommonSchemaOptions) => {
  const isRequired = options?.required ?? true;
  const fieldName = getSchemaFieldName(options?.name);

  const base = z
    .string()
    .trim()
    .min(1, `${fieldName} is required.`)
    .regex(PHONE_CODE_REGEX, `Invalid ${fieldName} format (e.g., +1, +91).`);

  if (!isRequired) {
    return base.nullish();
  }

  return base;
};

export const emailSchema = z
  .email("Please enter a valid email address")
  .trim()
  .min(1, "Email is required");

export function urlSchema(
  options?: CommonSchemaOptionsOptional,
): z.ZodUnion<[z.ZodOptional<z.ZodNullable<z.ZodURL>>, z.ZodLiteral<"">]>;
export function urlSchema(options: CommonSchemaOptionsRequired): z.ZodURL;
export function urlSchema(options?: CommonSchemaOptions) {
  const isRequired = options?.required ?? false;
  const fieldName = getSchemaFieldName(options?.name);
  const message = `Please enter a valid ${fieldName}`;

  const base = z.url(message).trim();

  return isRequired ? base : base.nullish().or(z.literal(""));
}

export const mobileNumberSchema = (options?: CommonSchemaOptions) => {
  const isRequired = options?.required ?? true;
  const fieldName = getSchemaFieldName(options?.name);

  const base = z
    .string()
    .trim()
    .min(1, `${fieldName} is required.`)
    .regex(MOBILE_NUMBER_REGEX, `Invalid ${fieldName} format.`);

  if (!isRequired) {
    return base.nullish();
  }

  return base;
};

export function descriptionSchema(
  options?: CommonSchemaOptionsRequired,
): z.ZodString;
export function descriptionSchema(
  options: CommonSchemaOptionsOptional,
): z.ZodOptional<z.ZodNullable<z.ZodString>>;
export function descriptionSchema(options?: CommonSchemaOptions) {
  const fieldName = getSchemaFieldName(options?.name);

  const baseSchema = z
    .string()
    .trim()
    .max(1000, `${fieldName} cannot exceed 1000 characters`);

  if (!options?.required) {
    return baseSchema.nullish();
  }

  return baseSchema.min(1, `${fieldName} is required.`);
}

export const passwordSchema = z
  .string()
  .min(1, "Password is required")
  .min(8, "Password must be at least 8 characters long")
  .regex(
    PASSWORD_UPPERCASE_REGEX,
    "Password must contain at least one uppercase letter",
  )
  .regex(
    PASSWORD_LOWERCASE_REGEX,
    "Password must contain at least one lowercase letter",
  )
  .regex(PASSWORD_NUMBER_REGEX, "Password must contain at least one number");

export const strictPasswordSchema = passwordSchema
  .min(10, "Password must be at least 10 characters long")
  .regex(
    PASSWORD_SPECIAL_CHAR_REGEX,
    "Must contain at least one special character (@$!%*?&)",
  )
  .refine((val) => !PASSWORD_NO_SPACE_REGEX.test(val), {
    message: "Password cannot contain spaces",
  });

export function uniqueValues<T>(
  getValue: (item: T) => string | null | undefined,
  key: keyof T & string,
  message: string,
) {
  return (items: T[], ctx: z.RefinementCtx) => {
    const seen = new Set<string>();

    items.forEach((item, index) => {
      const value = getValue(item)?.trim().toLowerCase();

      if (!value) return;

      if (seen.has(value)) {
        ctx.addIssue({ code: "custom", message, path: [index, key] });
      }

      seen.add(value);
    });
  };
}
