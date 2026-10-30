import z from "zod";

import { JOB_SCREENING_QUESTION_TYPE_OPTION_MAX_LENGTH } from "@/lib/constants/jobs-and-applications";
import { dateStringSchema, idSchema, stringSchema } from "@/lib/schemas/common";

function optionTextSchema(fieldName: string) {
  return stringSchema()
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
  jobScreeningQuestionTypeOptionId: idSchema(),
  jobScreeningQuestionTypeId: idSchema(),
  value: stringSchema(),
  label: stringSchema(),
  deactivatedAt: dateStringSchema().nullable(),
  createdAt: dateStringSchema().optional(),
  updatedAt: dateStringSchema().nullable().optional(),
  jobScreeningQuestionType: z.object({
    name: stringSchema(),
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
