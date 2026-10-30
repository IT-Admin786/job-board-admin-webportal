import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

export const jobScreeningQuestionApiSchema = z.object({
  jobScreeningQuestionId: idSchema(),
  jobId: idSchema(),
  jobScreeningQuestionTypeId: idSchema().nullable(),
  question: stringSchema().nullable(),
  questionInputType: z.enum(JobScreeningQuestionInputTypeEnum).nullable(),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
});

export const jobScreeningQuestionApiDataSchema = z.array(
  jobScreeningQuestionApiSchema,
);

export type ApiJobScreeningQuestion = z.infer<
  typeof jobScreeningQuestionApiSchema
>;
export type JobScreeningQuestionData = ApiJobScreeningQuestion[];
