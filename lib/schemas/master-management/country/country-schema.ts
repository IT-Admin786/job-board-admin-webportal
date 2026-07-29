import { z } from "zod";

import type { SchemaOptions } from "@/lib/schemas/common";
import {
  CURRENCY_CODE_LENGTH,
  ISO_ALPHA_REGEX,
  ISO2_LENGTH,
  ISO3_LENGTH,
} from "@/lib/constants";
import { nameSchema, phoneCodeSchema } from "@/lib/schemas/common";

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

const iso3CodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .toUpperCase()
    .min(1, options?.customMessage || "ISO3 Code is required.")
    .length(ISO3_LENGTH, `ISO3 Code must be exactly ${ISO3_LENGTH} characters.`)
    .regex(ISO_ALPHA_REGEX, "ISO3 Code must contain letters only.");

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

export const countrySchema = z.object({
  name: nameSchema({ customMessage: "Country Name is required." }),
  iso2Code: iso2CodeSchema(),
  iso3Code: iso3CodeSchema(),
  phoneCode: phoneCodeSchema(),
  currencyCode: currencyCodeSchema(),
});

export type CountryFormValues = z.infer<typeof countrySchema>;

export const countryDefaultValues: CountryFormValues = {
  name: "",
  iso2Code: "",
  iso3Code: "",
  phoneCode: "",
  currencyCode: "",
};

export const countriesDataSchema = z.array(
  countrySchema.extend({
    countryId: z.number(),
  }),
);

export type Country = z.infer<typeof countriesDataSchema>[number];
export type CountriesData = z.infer<typeof countriesDataSchema>;
