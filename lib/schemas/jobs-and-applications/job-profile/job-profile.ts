import z from "zod";

import { nameSchema } from "@/lib/schemas/common";

const jobProfileNameSchema = z.object({
  name: nameSchema({ name: "Name", regex: /.*/ }),
});

export const jobProfileSchema = jobProfileNameSchema.extend({
  deactivated: z.boolean(),
});

export type JobProfileFormValues = z.infer<typeof jobProfileSchema>;

export const jobProfileDefaultValue: JobProfileFormValues = {
  name: "",
  deactivated: false,
};

export const jobProfileApiSchema = jobProfileNameSchema.extend({
  jobProfileId: z.string(),
  deactivatedAt: z.coerce.date().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullable().optional(),
});

export const jobProfileApiDataSchema = z.array(jobProfileApiSchema);

export type ApiJobProfile = z.infer<typeof jobProfileApiSchema>;
export type JobProfileData = ApiJobProfile[];
