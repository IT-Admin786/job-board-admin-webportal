import z from "zod";

import { ZIP_CODE_MAX_LENGTH, ZIP_CODE_MIN_LENGTH } from "@/lib/constants";

export const addressSchema = z.object({
  addressLine1: z.string().trim().min(1, "Address Line 1 is required."),
  addressLine2: z.string().trim().optional(),
  countryId: z.coerce
    .number("Country is required.")
    .min(1, "Country is required."),
  stateId: z.coerce.number("State is required.").min(1, "State is required."),
  cityId: z.coerce.number("City is required.").min(1, "City is required."),
  zipCode: z
    .string()
    .trim()
    .min(
      ZIP_CODE_MIN_LENGTH,
      `Zip Code must be at least ${ZIP_CODE_MIN_LENGTH} characters.`,
    )
    .max(
      ZIP_CODE_MAX_LENGTH,
      `Zip Code cannot exceed ${ZIP_CODE_MAX_LENGTH} characters.`,
    ),
  latitude: z
    .string()
    .trim()
    .min(1, "Latitude is required.")
    .pipe(z.coerce.number("Latitude must be a valid number.")),
  longitude: z
    .string()
    .trim()
    .min(1, "Longitude is required.")
    .pipe(z.coerce.number("Longitude must be a valid number.")),
});

export type AddressFormInput = z.input<typeof addressSchema>;
export type AddressFormValues = z.output<typeof addressSchema>;

export const addressDefaultValues: AddressFormInput = {
  addressLine1: "",
  addressLine2: "",
  countryId: "",
  stateId: "",
  cityId: "",
  zipCode: "",
  latitude: "",
  longitude: "",
};

export const addressApiSchema = addressSchema
  .extend({
    addressId: z.string(),
    addressLine2: z.string().nullable().optional(),
    location: z.object({
      type: z.literal("Point"),
      coordinates: z.tuple([z.number(), z.number()]),
    }),
  })
  .omit({ latitude: true, longitude: true });

export const addressApiDataSchema = z.array(addressApiSchema);

export type Address = z.infer<typeof addressApiSchema>;
export type AddressData = Address[];
