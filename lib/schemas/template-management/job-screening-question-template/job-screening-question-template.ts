import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";
import {
  jobScreeningCustomQuestionDefaultValues,
  jobScreeningQuestionSchema,
} from "@/lib/schemas/jobs-and-applications";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

export const jobScreeningQuestionTemplateSchema =
  jobScreeningQuestionSchema.safeExtend({
    score: z
      .number("Score is required.")
      .int("Score must be a whole number.")
      .min(0, "Score cannot be negative."),
  });

export type JobScreeningQuestionTemplateFormValues = z.input<
  typeof jobScreeningQuestionTemplateSchema
>;

export const jobScreeningQuestionTemplateDefaultValue: JobScreeningQuestionTemplateFormValues =
  {
    ...jobScreeningCustomQuestionDefaultValues,
    score: 0,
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
  jobScreeningQuestionTypeId: idSchema().nullable(),
  question: stringSchema(),
  questionInputType: z.enum(JobScreeningQuestionInputTypeEnum),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
  score: z.number(),
  options: z.array(jobScreeningQuestionOptionTemplateApiSchema).default([]),
  idealAnswers: z.array(jobScreeningTemplateIdealAnswerApiSchema).default([]),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullable().optional(),
});

export type ApiJobScreeningQuestionTemplate = z.infer<
  typeof jobScreeningQuestionTemplateApiSchema
>;
