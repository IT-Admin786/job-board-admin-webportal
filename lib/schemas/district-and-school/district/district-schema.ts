import z from "zod";

import { idSchema } from "@/lib/schemas/common";

export const districtSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  addressId: idSchema({ name: "Address" }),
});

export type DistrictFormValues = z.infer<typeof districtSchema>;

export const districtDefaultValues: DistrictFormValues = {
  name: "",
  addressId: "",
};

export const districtApiSchema = z.object({
  districtId: z.string(),
  name: z.string(),
  addressId: z.string(),
});

export const districtApiDataSchema = z.array(districtApiSchema);

export type District = z.infer<typeof districtApiSchema>;
export type DistrictData = District[];
