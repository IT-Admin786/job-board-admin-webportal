import z from "zod";

import {
  descriptionSchema,
  idSchema,
  nameSchema,
  stringSchema,
} from "@/lib/schemas/common";
import { jobScreeningQuestionTemplateApiSchema } from "@/lib/schemas/template-management/job-screening-question-template";

export const jobScreeningQuestionTemplateGroupSchema = z.object({
  jobProfileId: stringSchema({ name: "Job profile" }).min(
    1,
    "Job profile is required.",
  ),
  name: nameSchema({ name: "Name", regex: /.*/ }),
  description: descriptionSchema({ name: "Description", required: false }),
  jobScreeningQuestionTemplateIds: z.array(z.string()),
});

export type JobScreeningQuestionTemplateGroupFormValues = z.infer<
  typeof jobScreeningQuestionTemplateGroupSchema
>;

export const jobScreeningQuestionTemplateGroupDefaultValue: JobScreeningQuestionTemplateGroupFormValues =
  {
    jobProfileId: "",
    name: "",
    description: "",
    jobScreeningQuestionTemplateIds: [],
  };

export const jobScreeningQuestionTemplateGroupApiSchema = z.object({
  jobScreeningQuestionTemplateGroupId: idSchema(),
  jobProfileId: idSchema(),
  name: stringSchema(),
  description: stringSchema().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullable().optional(),
});

export const jobScreeningQuestionTemplateGroupApiDataSchema = z.array(
  jobScreeningQuestionTemplateGroupApiSchema,
);

export const jobScreeningQuestionTemplateGroupItemApiSchema = z.object({
  jobScreeningQuestionTemplateGroupItemId: idSchema(),
  jobScreeningQuestionTemplateGroupId: idSchema(),
  jobScreeningQuestionTemplateId: idSchema(),
  jobScreeningQuestionTemplate: jobScreeningQuestionTemplateApiSchema,
});

export const jobScreeningQuestionTemplateGroupDetailApiSchema =
  jobScreeningQuestionTemplateGroupApiSchema.extend({
    items: z.array(jobScreeningQuestionTemplateGroupItemApiSchema),
  });

export type ApiJobScreeningQuestionTemplateGroup = z.infer<
  typeof jobScreeningQuestionTemplateGroupApiSchema
>;
export type ApiJobScreeningQuestionTemplateGroupDetail = z.infer<
  typeof jobScreeningQuestionTemplateGroupDetailApiSchema
>;
export type JobScreeningQuestionTemplateGroupData =
  ApiJobScreeningQuestionTemplateGroup[];
