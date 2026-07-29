import { z } from "zod";

import type { SchemaOptions } from "@/lib/schemas/common";
import {
  CURRENCY_CODE_LENGTH,
  ISO_ALPHA_REGEX,
  ISO2_LENGTH,
  PHONE_CODE_REGEX,
  TIMEZONE_REGEX,
} from "@/lib/constants";
import { nameSchema } from "@/lib/schemas/common";
import { isValidTimeZone } from "@/lib/utils";

const phoneCodeSchema = (options?: SchemaOptions) => {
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

const iso2CodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .toUpperCase()
    .min(1, options?.customMessage || "ISO2 Code is required.")
    .length(ISO2_LENGTH, `ISO2 Code must be exactly ${ISO2_LENGTH} characters.`)
    .regex(ISO_ALPHA_REGEX, "ISO2 Code must contain letters only.");

  if (!isRequired) {
    return base.optional();
  }

  return base;
};

const currencyCodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .toUpperCase()
    .min(1, options?.customMessage || "Currency Code is required.")
    .length(
      CURRENCY_CODE_LENGTH,
      `Currency Code must be exactly ${CURRENCY_CODE_LENGTH} characters.`,
    )
    .regex(ISO_ALPHA_REGEX, "Currency Code must contain letters only.");

  if (!isRequired) {
    return base.optional();
  }

  return base;
};

const timeZoneSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .min(1, options?.customMessage || "Time Zone is required.")
    .refine(
      (val) => {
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
    return base.optional();
  }

  return base;
};

export const countrySchema = z.object({
  countryId: z.number(),
  name: z.string(),
  iso2Code: z.string(),
  iso3Code: z.string(),
  phoneCode: z.string(),
  currencyCode: z.string(),
});

export const countriesDataSchema = z.array(countrySchema);

export type Country = z.infer<typeof countrySchema>;
export type CountriesData = z.infer<typeof countriesDataSchema>;

export const defaultValues = {
  name: "",
  phoneCode: "",
  iso2: "",
  currencyCode: "",
  timeZone: "",
};

export const getCountryValidationSchema = () =>
  z.object({
    name: nameSchema({ customMessage: "Country Name is required." }),
    phoneCode: phoneCodeSchema(),
    iso2: iso2CodeSchema(),
    currencyCode: currencyCodeSchema(),
    timeZone: timeZoneSchema(),
  });

export type CountryFormValues = z.infer<
  ReturnType<typeof getCountryValidationSchema>
>;
