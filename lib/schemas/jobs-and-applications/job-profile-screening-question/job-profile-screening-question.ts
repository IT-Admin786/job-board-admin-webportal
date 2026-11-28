import z from "zod";

import { idSchema, stringSchema } from "@/lib/schemas/common";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

export const jobProfileScreeningQuestionSchema = z.object({
  jobProfileScreeningQuestionId: idSchema({ required: false }),
  screeningQuestionId: idSchema({ name: "Screening question" }),
  question: stringSchema(),
  questionInputType: z.enum(JobScreeningQuestionInputTypeEnum),
  options: z.array(z.object({ value: stringSchema(), label: stringSchema() })),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
});

export type JobProfileScreeningQuestionFormValues = z.input<
  typeof jobProfileScreeningQuestionSchema
>;

export const jobProfileScreeningQuestionApiSchema = z.object({
  jobProfileScreeningQuestionId: idSchema(),
  jobProfileId: idSchema(),
  screeningQuestionId: idSchema(),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
  deactivatedAt: z.coerce.date().nullable(),
});

export const jobProfileScreeningQuestionApiDataSchema = z.array(
  jobProfileScreeningQuestionApiSchema,
);

export type ApiJobProfileScreeningQuestion = z.infer<
  typeof jobProfileScreeningQuestionApiSchema
>;
export type JobProfileScreeningQuestionData = ApiJobProfileScreeningQuestion[];

export type JobProfileScreeningQuestionQueryParams = BaseApiQueryParams & {
  jobProfileId?: string;
};
