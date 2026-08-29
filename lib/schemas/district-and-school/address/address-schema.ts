import z from "zod";

import { idSchema } from "@/lib/schemas/common";

export const addressSchema = z
  .object({
    addressLine1: z.string().trim().min(1, "Address Line 1 is required."),
    addressLine2: z.string().trim().optional(),
    countryId: idSchema({ name: "Country" }),
    stateId: idSchema({ name: "State" }),
    cityId: idSchema({ name: "City" }),
    zipCode: z.string().trim().min(1, "Zip Code is required."),
    latitude: z.string().trim().min(1, "Latitude is required."),
    longitude: z.string().trim().min(1, "Longitude is required."),
  })
  .refine((data) => !Number.isNaN(Number(data.latitude)), {
    message: "Latitude must be a valid number.",
    path: ["latitude"],
  })
  .refine((data) => !Number.isNaN(Number(data.longitude)), {
    message: "Longitude must be a valid number.",
    path: ["longitude"],
  });

export type AddressFormValues = z.infer<typeof addressSchema>;

export const addressDefaultValues: AddressFormValues = {
  addressLine1: "",
  addressLine2: "",
  countryId: "",
  stateId: "",
  cityId: "",
  zipCode: "",
  latitude: "",
  longitude: "",
};

export const addressApiSchema = z.object({
  addressId: z.string(),
  addressLine1: z.string(),
  addressLine2: z.string().nullable().optional(),
  countryId: z.number(),
  stateId: z.number(),
  cityId: z.number(),
  zipCode: z.string(),
  location: z.object({
    type: z.literal("Point"),
    coordinates: z.tuple([z.number(), z.number()]),
  }),
});

export const addressApiDataSchema = z.array(addressApiSchema);

export type Address = z.infer<typeof addressApiSchema>;
export type AddressData = Address[];
