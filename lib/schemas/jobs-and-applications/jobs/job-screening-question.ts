import z from "zod";

import {
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_MAX_LENGTH,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
  JOB_SCREENING_QUESTION_PLACEHOLDER_REGEX,
} from "@/lib/constants/jobs-and-applications";
import { idSchema, stringSchema } from "@/lib/schemas/common";
import {
  JobScreeningQuestionInputTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";

export const jobScreeningQuestionSchema = z
  .object({
    jobScreeningQuestionId: idSchema().nullish(),
    jobScreeningQuestionTypeId: idSchema().nullish(),
    question: stringSchema()
      .min(1, "Question is required.")
      .max(
        JOB_SCREENING_QUESTION_MAX_LENGTH,
        `Question must be at most ${JOB_SCREENING_QUESTION_MAX_LENGTH} characters.`,
      )
      .refine(
        (question) => !JOB_SCREENING_QUESTION_PLACEHOLDER_REGEX.test(question),
        "Replace the text in curly braces, such as {skill}, with your own words.",
      ),
    responseType: z.enum(JobScreeningQuestionInputTypeEnum),
    options: z
      .array(
        stringSchema().max(
          JOB_SCREENING_OPTION_MAX_LENGTH,
          `Option must be at most ${JOB_SCREENING_OPTION_MAX_LENGTH} characters.`,
        ),
      )
      .max(
        JOB_SCREENING_MAX_OPTIONS,
        `You can add at most ${JOB_SCREENING_MAX_OPTIONS} options.`,
      )
      .nullish(),
    idealAnswer: stringSchema().nullish(),
    isRange: z.boolean().nullish(),
    minValue: z.number().min(0, "Minimum value cannot be negative.").nullish(),
    maxValue: z.number().min(0, "Maximum value cannot be negative.").nullish(),
    idealAnswers: z.array(z.string()).nullish(),
    isEssential: z.boolean(),
    isRequired: z.boolean(),
  })
  .superRefine((val, ctx) => {
    if (
      val.responseType === JobScreeningQuestionInputTypeEnum.DATE &&
      !val.idealAnswer
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Ideal date is required.",
        path: ["idealAnswer"],
      });
    }
    if (
      val.responseType === JobScreeningQuestionInputTypeEnum.NUMERIC &&
      val.isRange
    ) {
      if (typeof val.minValue !== "number") {
        ctx.addIssue({
          code: "custom",
          message: "Minimum value is required.",
          path: ["minValue"],
        });
      }
      if (typeof val.maxValue !== "number") {
        ctx.addIssue({
          code: "custom",
          message: "Maximum value is required.",
          path: ["maxValue"],
        });
      }
      if (
        typeof val.minValue === "number" &&
        typeof val.maxValue === "number" &&
        val.minValue > val.maxValue
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Maximum value must be greater than or equal to minimum.",
          path: ["maxValue"],
        });
      }
    }
    if (JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(val.responseType)) {
      const options = val.options ?? [];
      if (options.length < JOB_SCREENING_MIN_OPTIONS) {
        ctx.addIssue({
          code: "custom",
          message: `Add at least ${JOB_SCREENING_MIN_OPTIONS} options.`,
          path: ["options"],
        });
      }
      options.forEach((option, index) => {
        const value = option.trim();
        if (!value) {
          ctx.addIssue({
            code: "custom",
            message: "Option is required.",
            path: ["options", index],
          });
        } else if (
          options.findIndex((other) => other.trim() === value) !== index
        ) {
          ctx.addIssue({
            code: "custom",
            message: "Option must be unique.",
            path: ["options", index],
          });
        }
      });
    }
    if (
      JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(val.responseType) &&
      val.idealAnswers?.some((answer) => !val.options?.includes(answer))
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Ideal answers must be from the available options.",
        path: ["idealAnswers"],
      });
    }
  });

export type JobScreeningQuestion = z.input<typeof jobScreeningQuestionSchema>;

export const jobScreeningQuestionsSchema = z.object({
  screeningQuestions: z.array(jobScreeningQuestionSchema),
});

export type JobScreeningQuestions = z.input<typeof jobScreeningQuestionsSchema>;

export const jobScreeningCustomQuestionDefaultValues: JobScreeningQuestion = {
  jobScreeningQuestionTypeId: null,
  question: "",
  responseType: JobScreeningQuestionInputTypeEnum.BOOLEAN,
  idealAnswer: JobScreeningYesNoAnswerEnum.YES,
  isEssential: false,
  isRequired: true,
};
