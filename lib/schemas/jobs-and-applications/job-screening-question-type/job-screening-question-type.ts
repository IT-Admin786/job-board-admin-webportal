import z from "zod";

import { JOB_SCREENING_QUESTION_TYPE_TEMPLATE_MAX_LENGTH } from "@/lib/constants/jobs-and-applications";
import {
  dateStringSchema,
  idSchema,
  nameSchema,
  stringSchema,
} from "@/lib/schemas/common";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

const jobScreeningQuestionTypeBaseSchema = z.object({
  name: nameSchema({ name: "Name", regex: /.*/ }),
  questionTemplate: stringSchema()
    .min(1, "Question template is required.")
    .max(
      JOB_SCREENING_QUESTION_TYPE_TEMPLATE_MAX_LENGTH,
      `Question template cannot exceed ${JOB_SCREENING_QUESTION_TYPE_TEMPLATE_MAX_LENGTH} characters.`,
    ),
  inputType: z.enum(JobScreeningQuestionInputTypeEnum, {
    error: "Input type is required.",
  }),
});

export const jobScreeningQuestionTypeSchema =
  jobScreeningQuestionTypeBaseSchema.extend({
    deactivated: z.boolean(),
  });

export type JobScreeningQuestionTypeFormValues = z.infer<
  typeof jobScreeningQuestionTypeSchema
>;

export const jobScreeningQuestionTypeDefaultValue: JobScreeningQuestionTypeFormValues =
  {
    name: "",
    questionTemplate: "",
    inputType: JobScreeningQuestionInputTypeEnum.BOOLEAN,
    deactivated: false,
  };

export const jobScreeningQuestionTypeApiSchema =
  jobScreeningQuestionTypeBaseSchema.extend({
    jobScreeningQuestionTypeId: idSchema(),
    deactivatedAt: dateStringSchema().nullable(),
    createdAt: dateStringSchema().optional(),
    updatedAt: dateStringSchema().nullable().optional(),
  });

export const jobScreeningQuestionTypeApiDataSchema = z.array(
  jobScreeningQuestionTypeApiSchema,
);

export type ApiJobScreeningQuestionType = z.infer<
  typeof jobScreeningQuestionTypeApiSchema
>;
export type JobScreeningQuestionTypeData = ApiJobScreeningQuestionType[];
