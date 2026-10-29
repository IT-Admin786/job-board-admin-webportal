import z from "zod";

import { ALLOWED_NAME_REGEX } from "@/lib/constants";
import { idSchema, stringSchema } from "@/lib/schemas/common";
import { addressApiSchema } from "@/lib/schemas/district-and-school/address/address-schema";

export const districtSchema = z.object({
  name: stringSchema({ name: "Name", regex: ALLOWED_NAME_REGEX }),
  addressId: idSchema({ name: "Address" }),
});

export type DistrictFormValues = z.infer<typeof districtSchema>;

export const districtDefaultValues: DistrictFormValues = {
  name: "",
  addressId: "",
};

export const districtApiSchema = districtSchema.extend({
  districtId: idSchema(),
  address: addressApiSchema,
});

export const districtApiDataSchema = z.array(districtApiSchema);

export type District = z.infer<typeof districtApiSchema>;
export type DistrictData = District[];
