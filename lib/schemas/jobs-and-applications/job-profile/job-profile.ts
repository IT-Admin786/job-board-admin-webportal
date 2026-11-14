import z from "zod";

import { idSchema, nameSchema } from "@/lib/schemas/common";

const jobProfileNameSchema = z.object({
  name: nameSchema({ name: "Name", regex: /.*/ }),
});

export const jobProfileSchema = jobProfileNameSchema.extend({
  jobCategoryId: idSchema({ name: "Job Category" }),
  deactivated: z.boolean(),
});

export type JobProfileFormValues = z.infer<typeof jobProfileSchema>;

export const jobProfileDefaultValue: JobProfileFormValues = {
  name: "",
  jobCategoryId: "",
  deactivated: false,
};

const jobProfileCategoryApiSchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
});

export const jobProfileApiSchema = jobProfileNameSchema.extend({
  jobProfileId: z.string(),
  jobCategoryId: z.string(),
  category: jobProfileCategoryApiSchema.nullish(),
  deactivatedAt: z.coerce.date().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullable().optional(),
});

export const jobProfileApiDataSchema = z.array(jobProfileApiSchema);

export type ApiJobProfile = z.infer<typeof jobProfileApiSchema>;
export type JobProfileData = ApiJobProfile[];
