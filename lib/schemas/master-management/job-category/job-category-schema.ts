import z from "zod";

import { nameSchema } from "@/lib/schemas/common";

const jobCategoryNameSchema = z.object({
  name: nameSchema({ name: "Name", regex: /.*/ }),
});

export const jobCategorySchema = jobCategoryNameSchema.extend({
  deactivated: z.boolean(),
});

export type JobCategoryFormValues = z.infer<typeof jobCategorySchema>;

export const jobCategoryDefaultValue: JobCategoryFormValues = {
  name: "",
  deactivated: false,
};

export const jobCategoryApiSchema = jobCategoryNameSchema.extend({
  jobCategoryId: z.string(),
  deactivatedAt: z.coerce.date().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const jobCategoryApiDataSchema = z.array(jobCategoryApiSchema);

export type ApiJobCategory = z.infer<typeof jobCategoryApiSchema>;
export type JobCategoryData = ApiJobCategory[];
