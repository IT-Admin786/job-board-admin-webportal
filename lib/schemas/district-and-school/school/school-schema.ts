import z from "zod";

import { ALLOWED_NAME_REGEX } from "@/lib/constants";
import {
  dateStringSchema,
  idSchema,
  stringSchema,
  urlSchema,
} from "@/lib/schemas/common";
import { addressApiSchema } from "@/lib/schemas/district-and-school/address/address-schema";
import { districtSchema } from "@/lib/schemas/district-and-school/district/district-schema";

export const schoolSchema = z.object({
  districtId: idSchema({ name: "District" }),
  addressId: idSchema({ name: "Address" }),
  name: stringSchema({ name: "Name", regex: ALLOWED_NAME_REGEX }).min(
    1,
    "Name is required",
  ),
  slug: stringSchema().min(1, "Slug is required."),
  description: stringSchema().nullish(),
  website: urlSchema({ name: "Website", required: false }),
  logoUrl: urlSchema({ name: "Logo URL", required: false }),
  contactMobile: stringSchema().nullish(),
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
  schoolId: idSchema(),
  verifiedAt: dateStringSchema({ required: false }),
  address: addressApiSchema.nullish(),
  district: districtSchema.extend({ districtId: idSchema() }).nullish(),
  website: stringSchema({ name: "Website" })
    .nullish()
    .transform((value) => value ?? ""),
  logoUrl: stringSchema({ name: "Logo Url" })
    .nullish()
    .transform((value) => value ?? ""),
});

export const schoolApiDataSchema = z.array(schoolApiSchema);

export type ApiSchool = z.infer<typeof schoolApiSchema>;
