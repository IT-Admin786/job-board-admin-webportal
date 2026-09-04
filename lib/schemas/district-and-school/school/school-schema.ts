import z from "zod";

import { allowedNameRegex } from "@/lib/constants";
import { idSchema, nameSchema, urlSchema } from "@/lib/schemas/common";
import { addressApiSchema } from "@/lib/schemas/district-and-school/address/address-schema";
import { districtSchema } from "@/lib/schemas/district-and-school/district/district-schema";

export const schoolSchema = z.object({
  districtId: idSchema({ name: "District" }),
  addressId: idSchema({ name: "Address" }),
  name: nameSchema({ name: "Name is required.", regex: allowedNameRegex }),
  slug: z.string().trim().min(1, "Slug is required."),
  description: z.string().trim().nullish(),
  website: urlSchema({ name: "Website", required: false }),
  logoUrl: urlSchema({ name: "Logo URL", required: false }),
  contactMobile: z.string().trim().nullish(),
});

export type SchoolFormValues = z.infer<typeof schoolSchema>;

export const schoolDefaultValues: SchoolFormValues = {
  districtId: "",
  name: "",
  description: "",
  slug: "",
  website: "",
  logoUrl: "",
  contactMobile: "",
  addressId: "",
};

export const schoolApiSchema = schoolSchema.extend({
  schoolId: z.string(),
  address: addressApiSchema.nullish(),
  district: districtSchema.extend({ districtId: idSchema() }).nullish(),
});

export const schoolApiDataSchema = z.array(schoolApiSchema);

export type School = z.infer<typeof schoolApiSchema>;
export type SchoolData = School[];
