import z from "zod";

import {
  countryNameSchema,
  currencyCodeSchema,
  iso2CodeSchema,
  iso3CodeSchema,
  phoneCodeSchema,
  timeZoneSchema,
} from "./common";

export const defaultValues = {
  name: "",
  phoneCode: "",
  iso2: "",
  iso3: "",
  currencyCode: "",
  timeZone: "",
};

export const getCountryValidationSchema = () =>
  z.object({
    name: countryNameSchema(),
    phoneCode: phoneCodeSchema(),
    iso2: iso2CodeSchema(),
    iso3: iso3CodeSchema(),
    currencyCode: currencyCodeSchema(),
    timeZone: timeZoneSchema(),
  });

// Type export for your form state
export type CountryFormValues = z.infer<
  ReturnType<typeof getCountryValidationSchema>
>;
