import z from "zod";

import {
  JOB_SCREENING_CERTIFICATION_OPTIONS,
  JOB_SCREENING_EDUCATION_LEVEL_OPTIONS,
  JOB_SCREENING_LANGUAGE_PROFICIENCY_OPTIONS,
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_MAX_LENGTH,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
} from "@/lib/constants/jobs-and-applications";
import { stringSchema } from "@/lib/schemas/common";
import {
  JobScreeningQuestionTemplateEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";

export const jobScreeningQuestionSchema = z
  .object({
    template: z.enum(JobScreeningQuestionTemplateEnum).nullish(),
    question: stringSchema()
      .min(1, "Question is required.")
      .max(
        JOB_SCREENING_QUESTION_MAX_LENGTH,
        `Question must be at most ${JOB_SCREENING_QUESTION_MAX_LENGTH} characters.`,
      ),
    responseType: z.enum(JobScreeningResponseTypeEnum),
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
  })
  .superRefine((val, ctx) => {
    if (
      val.responseType === JobScreeningResponseTypeEnum.NUMERIC &&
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

export const jobScreeningQuestionsDefaultValues: JobScreeningQuestions = {
  screeningQuestions: [],
};

export const jobScreeningQuestionTemplates: Record<
  JobScreeningQuestionTemplateEnum,
  JobScreeningQuestion
> = {
  [JobScreeningQuestionTemplateEnum.WORK_AUTHORIZATION]: {
    question: "Are you legally authorized to work in the United States?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: true,
  },
  [JobScreeningQuestionTemplateEnum.YEARS_OF_EXPERIENCE]: {
    question: "How many years of relevant experience do you have?",
    responseType: JobScreeningResponseTypeEnum.NUMERIC,
    isRange: false,
    minValue: null,
    isEssential: false,
  },
  [JobScreeningQuestionTemplateEnum.EDUCATION_LEVEL]: {
    question: "What is your highest level of education?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_EDUCATION_LEVEL_OPTIONS,
    idealAnswers: ["Bachelor's Degree", "Master's Degree", "Doctorate"],
    isEssential: false,
  },
  [JobScreeningQuestionTemplateEnum.BACKGROUND_CHECK]: {
    question: "Are you willing to undergo a background check?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: true,
  },
  [JobScreeningQuestionTemplateEnum.DRIVERS_LICENSE]: {
    question: "Do you have a valid driver's license?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: false,
  },
  [JobScreeningQuestionTemplateEnum.LANGUAGE_PROFICIENCY]: {
    question: "What is your proficiency level in English?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_LANGUAGE_PROFICIENCY_OPTIONS,
    idealAnswers: ["Professional", "Fluent", "Native"],
    isEssential: false,
  },
  [JobScreeningQuestionTemplateEnum.CERTIFICATION]: {
    question: "Which teaching certification do you currently hold?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_CERTIFICATION_OPTIONS,
    idealAnswers: ["Standard / Professional", "Advanced / Master"],
    isEssential: true,
  },
  [JobScreeningQuestionTemplateEnum.CUSTOM]: {
    question: "",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: false,
  },
};
