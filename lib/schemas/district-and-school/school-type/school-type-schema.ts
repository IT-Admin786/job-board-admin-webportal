import z from "zod";

import { nameSchema } from "@/lib/schemas/common";

export const schoolTypeSchema = z.object({
  name: nameSchema({ name: "name" }),
});

export type SchoolTypeFormValues = z.infer<typeof schoolTypeSchema>;

export const schoolTypeDefaultValue: SchoolTypeFormValues = {
  name: "",
};

export const schoolTypeApiSchema = schoolTypeSchema.extend({
  name: z.string(),
  schoolTypeId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const schoolTypeApiDataSchema = z.array(schoolTypeApiSchema);

export type ApiSchoolType = z.infer<typeof schoolTypeApiSchema>;
export type SchoolTypeData = ApiSchoolType[];
