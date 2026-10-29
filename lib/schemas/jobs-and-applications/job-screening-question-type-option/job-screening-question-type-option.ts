import z from "zod";

import { JOB_SCREENING_QUESTION_TYPE_OPTION_MAX_LENGTH } from "@/lib/constants/jobs-and-applications";
import { idSchema } from "@/lib/schemas/common";

function optionTextSchema(fieldName: string) {
  return z
    .string()
    .trim()
    .min(1, `${fieldName} is required.`)
    .max(
      JOB_SCREENING_QUESTION_TYPE_OPTION_MAX_LENGTH,
      `${fieldName} cannot exceed ${JOB_SCREENING_QUESTION_TYPE_OPTION_MAX_LENGTH} characters.`,
    );
}

export const jobScreeningQuestionTypeOptionSchema = z.object({
  jobScreeningQuestionTypeId: idSchema({ name: "Question type" }),
  label: optionTextSchema("Label"),
  value: optionTextSchema("Value"),
  deactivated: z.boolean(),
});

export type JobScreeningQuestionTypeOptionFormValues = z.infer<
  typeof jobScreeningQuestionTypeOptionSchema
>;

export const jobScreeningQuestionTypeOptionDefaultValue: JobScreeningQuestionTypeOptionFormValues =
  {
    jobScreeningQuestionTypeId: "",
    label: "",
    value: "",
    deactivated: false,
  };

export const jobScreeningQuestionTypeOptionApiSchema = z.object({
  jobScreeningQuestionTypeOptionId: z.string(),
  jobScreeningQuestionTypeId: z.string(),
  value: z.string(),
  label: z.string(),
  deactivatedAt: z.coerce.date().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullable().optional(),
  jobScreeningQuestionType: z.object({
    name: z.string(),
  }),
});

export const jobScreeningQuestionTypeOptionApiDataSchema = z.array(
  jobScreeningQuestionTypeOptionApiSchema,
);

export type ApiJobScreeningQuestionTypeOption = z.infer<
  typeof jobScreeningQuestionTypeOptionApiSchema
>;
export type JobScreeningQuestionTypeOptionData =
  ApiJobScreeningQuestionTypeOption[];

export type JobScreeningQuestionTypeOptionQueryParams = BaseApiQueryParams & {
  jobScreeningQuestionTypeId?: string;
};
