import { z } from "zod";

import {
  COUNTRY_NAME_MAX_LENGTH,
  NAME_REGEX,
  PHONE_CODE_REGEX,
} from "@/lib/constants";

export interface SchemaOptions {
  required?: boolean;
  customMessage?: string;
}

/**
 * Validates a Name field
 * Supports international letters, spaces, hyphens, and apostrophes.
 */
export const nameSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .min(1, options?.customMessage || "Name is required.")
    .max(
      COUNTRY_NAME_MAX_LENGTH,
      `Name cannot exceed ${COUNTRY_NAME_MAX_LENGTH} characters.`,
    )
    .regex(NAME_REGEX, "Name contains invalid characters.");

  if (!isRequired) {
    return base.optional();
  }

  return base;
};

/**
 * Validates an ID field
 */
export const idSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .min(1, options?.customMessage || "ID is required.");

  if (!isRequired) {
    return base.optional();
  }

  return base;
};

export const phoneCodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .min(1, options?.customMessage || "Phone Code is required.")
    .regex(PHONE_CODE_REGEX, "Invalid phone code format (e.g., +1, +91).");

  if (!isRequired) {
    return base.optional();
  }

  return base;
};
