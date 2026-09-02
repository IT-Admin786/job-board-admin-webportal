import z from "zod";

import {
  descriptionSchema,
  idSchema,
  mobileNumberSchema,
  urlSchema,
} from "@/lib/schemas/common";

export const schoolSchema = z.object({
  districtId: idSchema({ name: "District" }),
  name: z.string().trim().min(1, "Name is required."),
  slug: z.string().trim().min(1, "Slug is required."),
  website: urlSchema({ required: true, name: "website url" }),
  logoUrl: urlSchema({ required: true, name: "logo URL" }),
  contactMobile: mobileNumberSchema({ name: "Contact mobile" }),
  addressId: idSchema({ name: "Address" }),
  description: descriptionSchema({ required: true, name: "Description" }),
});

export type SchoolFormValues = z.infer<typeof schoolSchema>;

export const schoolDefaultValues: SchoolFormValues = {
  districtId: "",
  name: "",
  slug: "",
  website: "",
  logoUrl: "",
  contactMobile: "",
  addressId: "",
  description: "",
};

export const schoolApiSchema = schoolSchema.extend({ schoolId: z.string() });

export const schoolApiDataSchema = z.array(schoolApiSchema);

export type School = z.infer<typeof schoolApiSchema>;
export type SchoolData = School[];
