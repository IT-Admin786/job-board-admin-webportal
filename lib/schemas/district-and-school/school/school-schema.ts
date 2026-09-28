import z from "zod";

import { ALLOWED_NAME_REGEX } from "@/lib/constants";
import { idSchema, nameSchema, urlSchema } from "@/lib/schemas/common";
import { addressApiSchema } from "@/lib/schemas/district-and-school/address/address-schema";
import { districtSchema } from "@/lib/schemas/district-and-school/district/district-schema";

export const schoolSchema = z.object({
  districtId: idSchema({ name: "District" }),
  addressId: idSchema({ name: "Address" }),
  name: nameSchema({ name: "Name", required: true, regex: ALLOWED_NAME_REGEX }),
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
  website: z
    .string()
    .nullable()
    .optional()
    .transform((value) => value ?? ""),
  logoUrl: z
    .string()
    .nullable()
    .optional()
    .transform((value) => value ?? ""),
});

export const schoolApiDataSchema = z.array(schoolApiSchema);

export type ApiSchool = z.infer<typeof schoolApiSchema>;
