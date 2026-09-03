import { z } from "zod";

import {
  CURRENCY_CODE_LENGTH,
  ISO_ALPHA_REGEX,
  ISO2_LENGTH,
  ISO3_LENGTH,
} from "@/lib/constants";
import { nameSchema, phoneCodeSchema } from "@/lib/schemas/common";

const iso2CodeSchema = () => {
  const base = z
    .string()
    .trim()
    .toUpperCase()
    .min(1, "ISO2 Code is required.")
    .length(ISO2_LENGTH, `ISO2 Code must be exactly ${ISO2_LENGTH} characters.`)
    .regex(ISO_ALPHA_REGEX, "ISO2 Code must contain letters only.");

  return base;
};

const iso3CodeSchema = () => {
  const base = z
    .string()
    .trim()
    .toUpperCase()
    .min(1, "ISO3 Code is required.")
    .length(ISO3_LENGTH, `ISO3 Code must be exactly ${ISO3_LENGTH} characters.`)
    .regex(ISO_ALPHA_REGEX, "ISO3 Code must contain letters only.");

  return base;
};

const currencyCodeSchema = () => {
  const base = z
    .string()
    .trim()
    .toUpperCase()
    .min(1, "Currency Code is required.")
    .length(
      CURRENCY_CODE_LENGTH,
      `Currency Code must be exactly ${CURRENCY_CODE_LENGTH} characters.`,
    )
    .regex(ISO_ALPHA_REGEX, "Currency Code must contain letters only.");

  return base;
};

export const countrySchema = z.object({
  name: nameSchema({ name: "Country" }),
  iso2Code: iso2CodeSchema(),
  iso3Code: iso3CodeSchema(),
  phoneCode: phoneCodeSchema(),
  deactivated: z.boolean().optional(),
  currencyCode: currencyCodeSchema(),
});

export type Country = z.input<typeof countrySchema>;

export const countryDefaultValues: Country = {
  name: "",
  iso2Code: "",
  iso3Code: "",
  phoneCode: "",
  currencyCode: "",
  deactivated: true,
};

export type CountryPutPayload = {
  countryId: number;
  country: Partial<Country>;
};

export const countryApiSchema = countrySchema
  .extend({
    countryId: z.number(),
    deactivatedAt: z.coerce.date().nullable(),
  })
  .omit({ deactivated: true });

export const countryApiDataSchema = z.array(countryApiSchema);

export type ApiCountry = z.infer<typeof countryApiSchema>;
