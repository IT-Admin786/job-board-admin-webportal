import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";

export const jobScreeningIdealAnswerApiSchema = z.object({
  jobScreeningIdealAnswerId: idSchema(),
  jobScreeningQuestionId: idSchema(),
  idealAnswer: stringSchema().nullish(),
  minValue: z.number().nullish(),
  maxValue: z.number().nullish(),
});

export const jobScreeningIdealAnswerApiDataSchema = z.array(
  jobScreeningIdealAnswerApiSchema,
);

export const jobScreeningQuestionIdealAnswersSchema = z
  .array(
    jobScreeningIdealAnswerApiSchema.omit({
      jobScreeningQuestionId: true,
    }),
  )
  .nullish();

export type ApiJobScreeningIdealAnswer = z.infer<
  typeof jobScreeningIdealAnswerApiSchema
>;
export type JobScreeningIdealAnswerData = ApiJobScreeningIdealAnswer[];
