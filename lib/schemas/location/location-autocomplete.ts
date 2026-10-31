import z from "zod";

export const locationAutocompleteAddressApiSchema = z.object({
  name: z.string().optional(),
  road: z.string().optional(),
  neighbourhood: z.string().optional(),
  suburb: z.string().optional(),
  city: z.string().optional(),
  county: z.string().optional(),
  state: z.string().optional(),
  stateCode: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  countryCode: z.string().optional(),
});

export const locationAutocompleteApiSchema = z.object({
  placeId: z.string().optional(),
  displayName: z.string().optional(),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
  address: locationAutocompleteAddressApiSchema.optional(),
});

export const locationAutocompleteApiDataSchema = z.array(
  locationAutocompleteApiSchema,
);

export type ApiLocationAutocompleteAddress = z.infer<
  typeof locationAutocompleteAddressApiSchema
>;

export type ApiLocationAutocomplete = z.infer<
  typeof locationAutocompleteApiSchema
>;
