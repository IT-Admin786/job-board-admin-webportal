import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";
import {
  jobScreeningCustomQuestionDefaultValues,
  jobScreeningQuestionSchema,
} from "@/lib/schemas/jobs-and-applications";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

export const jobScreeningQuestionTemplateSchema =
  jobScreeningQuestionSchema.and(
    z.object({
      jobProfileId: stringSchema({ name: "Job profile" }).min(
        1,
        "Job profile is required.",
      ),
    }),
  );

export type JobScreeningQuestionTemplateFormValues = z.input<
  typeof jobScreeningQuestionTemplateSchema
>;

export const jobScreeningQuestionTemplateDefaultValue: JobScreeningQuestionTemplateFormValues =
  {
    ...jobScreeningCustomQuestionDefaultValues,
    jobProfileId: "",
  };

export const jobScreeningQuestionOptionTemplateApiSchema = z.object({
  jobScreeningQuestionOptionTemplateId: idSchema(),
  jobScreeningQuestionTemplateId: idSchema(),
  value: stringSchema(),
  label: stringSchema(),
});

export type ApiJobScreeningQuestionOptionTemplate = z.infer<
  typeof jobScreeningQuestionOptionTemplateApiSchema
>;

export const jobScreeningTemplateIdealAnswerApiSchema = z.object({
  jobScreeningTemplateIdealAnswerId: idSchema(),
  jobScreeningQuestionTemplateId: idSchema(),
  idealAnswer: stringSchema(),
});

export type ApiJobScreeningTemplateIdealAnswer = z.infer<
  typeof jobScreeningTemplateIdealAnswerApiSchema
>;

export const jobScreeningQuestionTemplateApiSchema = z.object({
  jobScreeningQuestionTemplateId: idSchema(),
  jobProfileId: idSchema(),
  jobScreeningQuestionTypeId: idSchema().nullable(),
  question: stringSchema(),
  questionInputType: z.enum(JobScreeningQuestionInputTypeEnum),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
  options: z.array(jobScreeningQuestionOptionTemplateApiSchema).default([]),
  idealAnswers: z.array(jobScreeningTemplateIdealAnswerApiSchema).default([]),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullable().optional(),
});

export const jobScreeningQuestionTemplateApiDataSchema = z.array(
  jobScreeningQuestionTemplateApiSchema,
);

export type ApiJobScreeningQuestionTemplate = z.infer<
  typeof jobScreeningQuestionTemplateApiSchema
>;
export type JobScreeningQuestionTemplateData =
  ApiJobScreeningQuestionTemplate[];
