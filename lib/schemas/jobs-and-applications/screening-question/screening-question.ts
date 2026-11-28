import z from "zod";

import {
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_MAX_LENGTH,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
} from "@/lib/constants/jobs-and-applications";
import { idSchema, nameSchema, stringSchema } from "@/lib/schemas/common";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

const screeningQuestionOptionSchema = z.object({
  screeningQuestionOptionId: idSchema({ required: false }),
  value: stringSchema(),
  label: stringSchema().max(
    JOB_SCREENING_OPTION_MAX_LENGTH,
    `Option must be at most ${JOB_SCREENING_OPTION_MAX_LENGTH} characters.`,
  ),
});

export const screeningQuestionSchema = z
  .object({
    label: nameSchema({ name: "Label", regex: /.*/ }),
    question: stringSchema()
      .min(1, "Question is required.")
      .max(
        JOB_SCREENING_QUESTION_MAX_LENGTH,
        `Question must be at most ${JOB_SCREENING_QUESTION_MAX_LENGTH} characters.`,
      ),
    inputType: z.enum(JobScreeningQuestionInputTypeEnum, {
      error: "Input type is required.",
    }),
    deactivated: z.boolean(),
    options: z
      .array(screeningQuestionOptionSchema)
      .max(
        JOB_SCREENING_MAX_OPTIONS,
        `You can add at most ${JOB_SCREENING_MAX_OPTIONS} options.`,
      ),
  })
  .superRefine(({ inputType, options }, ctx) => {
    if (!JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(inputType)) return;

    if (options.length < JOB_SCREENING_MIN_OPTIONS) {
      ctx.addIssue({
        code: "custom",
        message: `Add at least ${JOB_SCREENING_MIN_OPTIONS} options.`,
        path: ["options"],
      });
    }
    options.forEach(({ label, value }, index) => {
      if (!label) {
        ctx.addIssue({
          code: "custom",
          message: "Option is required.",
          path: ["options", index, "label"],
        });
      } else if (
        options.findIndex((option) => option.value === value) !== index
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Option must be unique.",
          path: ["options", index, "label"],
        });
      }
    });
  });

export type ScreeningQuestionFormValues = z.input<
  typeof screeningQuestionSchema
>;

export const screeningQuestionDefaultValue: ScreeningQuestionFormValues = {
  label: "",
  question: "",
  inputType: JobScreeningQuestionInputTypeEnum.BOOLEAN,
  deactivated: false,
  options: [],
};

export const screeningQuestionOptionApiSchema = z.object({
  screeningQuestionOptionId: idSchema(),
  screeningQuestionId: idSchema(),
  value: stringSchema(),
  label: stringSchema(),
});

export const screeningQuestionOptionApiDataSchema = z.array(
  screeningQuestionOptionApiSchema,
);

export type ApiScreeningQuestionOption = z.infer<
  typeof screeningQuestionOptionApiSchema
>;

export const screeningQuestionApiSchema = z.object({
  screeningQuestionId: idSchema(),
  label: stringSchema(),
  question: stringSchema(),
  inputType: z.enum(JobScreeningQuestionInputTypeEnum),
  deactivatedAt: z.coerce.date().nullable(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullable().optional(),
});

export const screeningQuestionApiDataSchema = z.array(
  screeningQuestionApiSchema,
);

export type ApiScreeningQuestion = z.infer<typeof screeningQuestionApiSchema>;
export type ScreeningQuestionData = ApiScreeningQuestion[];

export type ScreeningQuestionWithOptions = ApiScreeningQuestion & {
  options: ApiScreeningQuestionOption[];
};

export type ScreeningQuestionQueryParams = BaseApiQueryParams & {
  status?: string;
};

export type ScreeningQuestionOptionQueryParams = BaseApiQueryParams & {
  screeningQuestionId?: string;
};
