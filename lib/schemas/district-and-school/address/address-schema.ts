import z from "zod";

import {
  ZIP_CODE_MAX_LENGTH,
  ZIP_CODE_MIN_LENGTH,
} from "@/lib/constants/form-constants";
import { nameSchema } from "@/lib/schemas/common";

export const addressSchema = z.object({
  addressLine1: z.string().trim().min(1, "Address Line 1 is required."),
  addressLine2: z.string().trim().optional(),
  country: nameSchema({ name: "Country" }),
  state: nameSchema({ name: "State" }),
  city: nameSchema({ name: "City" }),
  countryCode: z.string().trim().min(1, "Country Code is required."),
  stateCode: z.string().trim().min(1, "State Code is required."),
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
    .refine((val) => val !== 0, { message: "Latitude is required." })
    .min(-90, "Latitude must be between -90 and 90.")
    .max(90, "Latitude must be between -90 and 90."),
  longitude: z.coerce
    .number("Longitude is required.")
    .refine((val) => val !== 0, { message: "Longitude is required." })
    .min(-180, "Longitude must be between -180 and 180.")
    .max(180, "Longitude must be between -180 and 180."),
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
  stateCode: "",
  countryCode: "",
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
