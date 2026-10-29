import z from "zod";

import {
  JOB_SCREENING_CERTIFICATION_OPTIONS,
  JOB_SCREENING_EDUCATION_LEVEL_OPTIONS,
  JOB_SCREENING_LANGUAGE_PROFICIENCY_OPTIONS,
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_MAX_LENGTH,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
} from "@/lib/constants/jobs-and-applications";
import {
  JobScreeningQuestionTypeEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";

export const jobScreeningQuestionSchema = z
  .object({
    type: z.enum(JobScreeningQuestionTypeEnum),
    question: z
      .string()
      .trim()
      .min(1, "Question is required.")
      .max(
        JOB_SCREENING_QUESTION_MAX_LENGTH,
        `Question must be at most ${JOB_SCREENING_QUESTION_MAX_LENGTH} characters.`,
      ),
    responseType: z.enum(JobScreeningResponseTypeEnum),
    country: z.string().trim().nullish(),
    options: z
      .array(
        z
          .string()
          .trim()
          .max(
            JOB_SCREENING_OPTION_MAX_LENGTH,
            `Option must be at most ${JOB_SCREENING_OPTION_MAX_LENGTH} characters.`,
          ),
      )
      .max(
        JOB_SCREENING_MAX_OPTIONS,
        `You can add at most ${JOB_SCREENING_MAX_OPTIONS} options.`,
      )
      .nullish(),
    idealAnswer: z.string().nullish(),
    isEssential: z.boolean(),
  })
  .superRefine((val, ctx) => {
    if (
      val.type === JobScreeningQuestionTypeEnum.WORK_AUTHORIZATION &&
      !val.country
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Country is required.",
        path: ["country"],
      });
    }
    if (val.responseType === JobScreeningResponseTypeEnum.RADIO) {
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
      val.responseType === JobScreeningResponseTypeEnum.RADIO &&
      val.idealAnswer &&
      !val.options?.includes(val.idealAnswer)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Ideal answer must be one of the available options.",
        path: ["idealAnswer"],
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

export const jobScreeningQuestionDefaultValues: Record<
  JobScreeningQuestionTypeEnum,
  JobScreeningQuestion
> = {
  [JobScreeningQuestionTypeEnum.WORK_AUTHORIZATION]: {
    type: JobScreeningQuestionTypeEnum.WORK_AUTHORIZATION,
    question: "Are you legally authorized to work in [Country]?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    country: "United States",
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: true,
  },
  [JobScreeningQuestionTypeEnum.YEARS_OF_EXPERIENCE]: {
    type: JobScreeningQuestionTypeEnum.YEARS_OF_EXPERIENCE,
    question: "How many years of relevant experience do you have?",
    responseType: JobScreeningResponseTypeEnum.NUMERIC,
    idealAnswer: "",
    isEssential: false,
  },
  [JobScreeningQuestionTypeEnum.EDUCATION_LEVEL]: {
    type: JobScreeningQuestionTypeEnum.EDUCATION_LEVEL,
    question: "What is your highest level of education?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_EDUCATION_LEVEL_OPTIONS,
    idealAnswer: "Bachelor's Degree",
    isEssential: false,
  },
  [JobScreeningQuestionTypeEnum.BACKGROUND_CHECK]: {
    type: JobScreeningQuestionTypeEnum.BACKGROUND_CHECK,
    question: "Are you willing to undergo a background check?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: true,
  },
  [JobScreeningQuestionTypeEnum.DRIVERS_LICENSE]: {
    type: JobScreeningQuestionTypeEnum.DRIVERS_LICENSE,
    question: "Do you have a valid driver's license?",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: false,
  },
  [JobScreeningQuestionTypeEnum.LANGUAGE_PROFICIENCY]: {
    type: JobScreeningQuestionTypeEnum.LANGUAGE_PROFICIENCY,
    question: "What is your proficiency level in English?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_LANGUAGE_PROFICIENCY_OPTIONS,
    idealAnswer: "Professional",
    isEssential: false,
  },
  [JobScreeningQuestionTypeEnum.CERTIFICATION]: {
    type: JobScreeningQuestionTypeEnum.CERTIFICATION,
    question: "Which teaching certification do you currently hold?",
    responseType: JobScreeningResponseTypeEnum.RADIO,
    options: JOB_SCREENING_CERTIFICATION_OPTIONS,
    idealAnswer: "Standard / Professional",
    isEssential: true,
  },
  [JobScreeningQuestionTypeEnum.CUSTOM]: {
    type: JobScreeningQuestionTypeEnum.CUSTOM,
    question: "",
    responseType: JobScreeningResponseTypeEnum.YES_NO,
    idealAnswer: JobScreeningYesNoAnswerEnum.YES,
    isEssential: false,
  },
};
