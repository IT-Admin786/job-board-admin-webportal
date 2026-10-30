import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";

export const jobScreeningQuestionOptionApiSchema = z.object({
  jobScreeningQuestionOptionId: idSchema(),
  jobScreeningQuestionId: idSchema(),
  value: stringSchema(),
  label: stringSchema(),
});

export const jobScreeningQuestionOptionApiDataSchema = z.array(
  jobScreeningQuestionOptionApiSchema,
);

export type ApiJobScreeningQuestionOption = z.infer<
  typeof jobScreeningQuestionOptionApiSchema
>;
export type JobScreeningQuestionOptionData = ApiJobScreeningQuestionOption[];
