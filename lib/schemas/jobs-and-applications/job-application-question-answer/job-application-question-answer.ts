import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";

export const jobApplicationQuestionAnswerApiSchema = z.object({
  jobApplicationQuestionAnswerId: idSchema(),
  jobApplicationId: idSchema(),
  jobScreeningQuestionId: idSchema(),
  answerLabel: stringSchema(),
  answerValue: stringSchema(),
  isIdeal: z.boolean(),
});

export const jobApplicationQuestionAnswerApiDataSchema = z.array(
  jobApplicationQuestionAnswerApiSchema,
);

export type ApiJobApplicationQuestionAnswer = z.infer<
  typeof jobApplicationQuestionAnswerApiSchema
>;
