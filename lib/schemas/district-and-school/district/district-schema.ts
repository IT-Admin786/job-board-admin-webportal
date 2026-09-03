import z from "zod";

import { idSchema } from "@/lib/schemas/common";
import { addressApiSchema } from "@/lib/schemas/district-and-school/address/address-schema";

export const districtSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  addressId: idSchema({ name: "Address" }),
});

export type DistrictFormValues = z.infer<typeof districtSchema>;

export const districtDefaultValues: DistrictFormValues = {
  name: "",
  addressId: "",
};

export const districtApiSchema = districtSchema.extend({
  districtId: z.string(),
  address: addressApiSchema,
});

export const districtApiDataSchema = z.array(districtApiSchema);

export type District = z.infer<typeof districtApiSchema>;
export type DistrictData = District[];
