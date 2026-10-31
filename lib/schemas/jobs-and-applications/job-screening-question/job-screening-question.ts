import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";
import { jobScreeningIdealAnswerApiDataSchema } from "@/lib/schemas/jobs-and-applications/job-screening-ideal-answer";
import { jobScreeningQuestionOptionApiDataSchema } from "@/lib/schemas/jobs-and-applications/job-screening-question-option";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

export const jobScreeningQuestionApiSchema = z.object({
  jobScreeningQuestionId: idSchema(),
  jobId: idSchema(),
  jobScreeningQuestionTypeId: idSchema().nullable(),
  question: stringSchema(),
  questionInputType: z.enum(JobScreeningQuestionInputTypeEnum),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
  minValue: z.number().nullish(),
  maxValue: z.number().nullish(),
  options: jobScreeningQuestionOptionApiDataSchema.nullish(),
  idealAnswers: jobScreeningIdealAnswerApiDataSchema.nullish(),
});

export const jobScreeningQuestionApiDataSchema = z.array(
  jobScreeningQuestionApiSchema,
);

export type ApiJobScreeningQuestion = z.infer<
  typeof jobScreeningQuestionApiSchema
>;
export type JobScreeningQuestionData = ApiJobScreeningQuestion[];
