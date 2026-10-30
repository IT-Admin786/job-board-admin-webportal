import z from "zod";

import { dateSchema, idSchema, nameSchema } from "@/lib/schemas/common";

export const schoolTypeSchema = z.object({
  name: nameSchema({ name: "name" }),
});

export type SchoolTypeFormValues = z.infer<typeof schoolTypeSchema>;

export const schoolTypeDefaultValue: SchoolTypeFormValues = {
  name: "",
};

export const schoolTypeApiSchema = schoolTypeSchema.extend({
  schoolTypeId: idSchema({ name: "School Type" }),
  createdAt: dateSchema({ name: "Date", required: false }),
  updatedAt: dateSchema({ name: "Date", required: false }),
});

export const schoolTypeApiDataSchema = z.array(schoolTypeApiSchema);

export type ApiSchoolType = z.infer<typeof schoolTypeApiSchema>;
export type SchoolTypeData = ApiSchoolType[];
