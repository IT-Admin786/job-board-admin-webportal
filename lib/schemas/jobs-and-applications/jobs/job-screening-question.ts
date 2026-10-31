import z from "zod";

import {
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_NUMERIC_RANGE_SEPARATOR,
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

const jobScreeningQuestionOptionSchema = z.object({
  jobScreeningQuestionOptionId: idSchema().nullish(),
  value: stringSchema(),
  label: stringSchema().max(
    JOB_SCREENING_OPTION_MAX_LENGTH,
    `Option must be at most ${JOB_SCREENING_OPTION_MAX_LENGTH} characters.`,
  ),
});

export type JobScreeningQuestionFormOption = z.input<
  typeof jobScreeningQuestionOptionSchema
>;

const jobScreeningQuestionIdealAnswerSchema = z.object({
  jobScreeningIdealAnswerId: idSchema().nullish(),
  idealAnswer: stringSchema(),
});

export type JobScreeningQuestionFormIdealAnswer = z.input<
  typeof jobScreeningQuestionIdealAnswerSchema
>;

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
    questionInputType: z.enum(JobScreeningQuestionInputTypeEnum),
    options: z
      .array(jobScreeningQuestionOptionSchema)
      .max(
        JOB_SCREENING_MAX_OPTIONS,
        `You can add at most ${JOB_SCREENING_MAX_OPTIONS} options.`,
      )
      .nullish(),
    idealAnswers: z.array(jobScreeningQuestionIdealAnswerSchema).nullish(),
    dealBreaker: z.boolean(),
    isRequired: z.boolean(),
  })
  .superRefine((val, ctx) => {
    const idealAnswer = val.idealAnswers?.[0]?.idealAnswer;

    if (
      val.questionInputType === JobScreeningQuestionInputTypeEnum.DATE &&
      !idealAnswer
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Ideal date is required.",
        path: ["idealAnswers"],
      });
    }
    if (
      val.questionInputType === JobScreeningQuestionInputTypeEnum.NUMERIC &&
      idealAnswer?.includes(JOB_SCREENING_NUMERIC_RANGE_SEPARATOR)
    ) {
      const [minValue, maxValue] = idealAnswer.split(
        JOB_SCREENING_NUMERIC_RANGE_SEPARATOR,
      );
      if (!minValue || !maxValue) {
        ctx.addIssue({
          code: "custom",
          message: "Minimum and maximum values are required.",
          path: ["idealAnswers"],
        });
      } else if (Number(minValue) > Number(maxValue)) {
        ctx.addIssue({
          code: "custom",
          message: "Maximum value must be greater than or equal to minimum.",
          path: ["idealAnswers"],
        });
      }
    }
    if (JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(val.questionInputType)) {
      const options = val.options ?? [];
      if (options.length < JOB_SCREENING_MIN_OPTIONS) {
        ctx.addIssue({
          code: "custom",
          message: `Add at least ${JOB_SCREENING_MIN_OPTIONS} options.`,
          path: ["options"],
        });
      }
      options.forEach(({ label }, index) => {
        if (!label) {
          ctx.addIssue({
            code: "custom",
            message: "Option is required.",
            path: ["options", index, "label"],
          });
        } else if (
          options.findIndex((option) => option.label === label) !== index
        ) {
          ctx.addIssue({
            code: "custom",
            message: "Option must be unique.",
            path: ["options", index, "label"],
          });
        }
      });
      if (
        val.idealAnswers?.some(
          ({ idealAnswer }) =>
            !options.some((option) => option.value === idealAnswer),
        )
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Ideal answers must be from the available options.",
          path: ["idealAnswers"],
        });
      }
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
  questionInputType: JobScreeningQuestionInputTypeEnum.BOOLEAN,
  options: [],
  idealAnswers: [{ idealAnswer: JobScreeningYesNoAnswerEnum.YES }],
  dealBreaker: false,
  isRequired: true,
};
