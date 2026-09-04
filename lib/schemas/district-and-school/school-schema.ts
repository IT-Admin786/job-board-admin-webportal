import z from "zod";

import { ALPHA_WITH_SPACE_REGEX } from "@/lib/constants";
import {
  idSchema,
  mobileNumberSchema,
  nameSchema,
  urlSchema,
} from "@/lib/schemas/common";
import { addressApiSchema } from "./address";

export const schoolApiSchema = z.object({
  schoolId: idSchema({ name: "School ID" }),
  districtId: idSchema({ name: "District ID" }),
  name: nameSchema({ name: "School Name", regex: ALPHA_WITH_SPACE_REGEX }),
  slug: z.string().trim(),
  addressId: idSchema({ name: "Address ID" }),
  website: urlSchema({ name: "Website", required: false }),
  logoUrl: urlSchema({ name: "Logo URL", required: false }),
  contactMobile: mobileNumberSchema({
    required: false,
    name: "Contact Mobile",
  }),
  address: addressApiSchema.nullish(),
});

export const schoolApiDataSchema = z.array(schoolApiSchema);

export type ApiSchool = z.output<typeof schoolApiSchema>;
