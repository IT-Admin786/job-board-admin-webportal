import z from "zod";

import { idSchema } from "@/lib/schemas/common";

const addressFieldsSchema = z.object({
  addressLine1: z.string().trim().min(1, "Address Line 1 is required."),
  addressLine2: z.string().trim().optional(),
  countryId: idSchema({ name: "Country" }),
  stateId: idSchema({ name: "State" }),
  cityId: idSchema({ name: "City" }),
  zipCode: z.string().trim().min(1, "Zip Code is required."),
  latitude: z.string().trim().optional(),
  longitude: z.string().trim().optional(),
});

export type AddressFormValues = z.infer<typeof addressFieldsSchema>;

// Backend requires coordinates on create, so latitude/longitude are required here.
export const addressSchema = addressFieldsSchema
  .refine((data) => !!data.latitude, {
    message: "Latitude is required.",
    path: ["latitude"],
  })
  .refine((data) => !!data.longitude, {
    message: "Longitude is required.",
    path: ["longitude"],
  })
  .refine((data) => !data.latitude || !Number.isNaN(Number(data.latitude)), {
    message: "Latitude must be a valid number.",
    path: ["latitude"],
  })
  .refine((data) => !data.longitude || !Number.isNaN(Number(data.longitude)), {
    message: "Longitude must be a valid number.",
    path: ["longitude"],
  });

// Backend's update DTO is a PartialType, so coordinates may be omitted to keep the existing location.
export const addressEditSchema = addressFieldsSchema
  .refine((data) => !data.latitude || !Number.isNaN(Number(data.latitude)), {
    message: "Latitude must be a valid number.",
    path: ["latitude"],
  })
  .refine((data) => !data.longitude || !Number.isNaN(Number(data.longitude)), {
    message: "Longitude must be a valid number.",
    path: ["longitude"],
  });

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
  label: z.string().nullable().optional(),
  addressLine1: z.string(),
  addressLine2: z.string().nullable().optional(),
  countryId: z.number(),
  stateId: z.number(),
  cityId: z.number(),
  zipCode: z.string(),
  location: z.record(z.string(), z.unknown()).nullable().optional(),
});

export const addressApiDataSchema = z.array(addressApiSchema);

export type Address = z.infer<typeof addressApiSchema>;
export type AddressData = Address[];

export type AddressApiPayload = Omit<
  AddressFormValues,
  "latitude" | "longitude"
> & {
  // Backend expects "latitude,longitude" as a single comma-separated string.
  coordinates?: string;
};
