import z from "zod";

import {
  ZIP_CODE_MAX_LENGTH,
  ZIP_CODE_MIN_LENGTH,
} from "@/lib/constants/form-constants";

export const addressSchema = z.object({
  addressLine1: z.string().trim().min(1, "Address Line 1 is required."),
  addressLine2: z.string().trim().optional(),
  country: z.string("Country is required.").min(1, "Country is required."),
  state: z.string("State is required.").min(1, "State is required."),
  city: z.string("City is required.").min(1, "City is required."),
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
  latitude: z.coerce
    .number("Latitude is required.")
    .min(1, "Latitude is required"),
  longitude: z.coerce
    .number("Longitude is required.")
    .min(1, "Longitude is required"),
});

export type AddressFormInput = z.input<typeof addressSchema>;
export type AddressFormValues = z.output<typeof addressSchema>;

export const addressDefaultValues: AddressFormInput = {
  addressLine1: "",
  addressLine2: "",
  country: "",
  state: "",
  city: "",
  zipCode: "",
  latitude: "",
  longitude: "",
};

export const addressApiSchema = addressSchema
  .extend({
    addressId: z.string(),
    addressLine2: z.string().nullish(),
    location: z.object({
      type: z.literal("Point"),
      coordinates: z.tuple([z.number(), z.number()]),
    }),
  })
  .omit({ latitude: true, longitude: true });

export const addressApiDataSchema = z.array(addressApiSchema);

export type Address = z.infer<typeof addressApiSchema>;
export type AddressData = Address[];
