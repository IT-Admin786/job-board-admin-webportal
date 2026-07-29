import z from "zod";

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
