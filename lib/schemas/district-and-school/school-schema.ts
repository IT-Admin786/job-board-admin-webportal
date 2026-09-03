import z from "zod";

import { ALPHA_WITH_SPACE_REGEX } from "@/lib/constants";
import { mobileNumberSchema, nameSchema } from "@/lib/schemas/common";
import { addressApiSchema } from "./address";

export const schoolApiSchema = z.object({
  schoolId: z.uuid(),
  districtId: z.uuid(),
  name: nameSchema({ name: "School Name", regex: ALPHA_WITH_SPACE_REGEX }),
  slug: z.string().trim(),
  addressId: z.uuid(),
  website: z.url().nullish(),
  logoUrl: z.url().nullish(),
  contactMobile: mobileNumberSchema({
    required: false,
    name: "Contact Mobile",
  }),
  address: addressApiSchema.nullish(),
});

export const schoolApiDataSchema = z.array(schoolApiSchema);

export type ApiSchool = z.output<typeof schoolApiSchema>;
