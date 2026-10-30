import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";

export const jobScreeningIdealAnswerApiSchema = z.object({
  jobScreeningIdealAnswerId: idSchema(),
  jobScreeningQuestionId: idSchema(),
  idealAnswer: stringSchema(),
});

export const jobScreeningIdealAnswerApiDataSchema = z.array(
  jobScreeningIdealAnswerApiSchema,
);

export type ApiJobScreeningIdealAnswer = z.infer<
  typeof jobScreeningIdealAnswerApiSchema
>;
export type JobScreeningIdealAnswerData = ApiJobScreeningIdealAnswer[];
