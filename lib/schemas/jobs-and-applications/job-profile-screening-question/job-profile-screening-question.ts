import z from "zod";

import { WHOLE_NUMBER_REGEX } from "@/lib/constants";
import { JOB_SCREENING_OPTION_RESPONSE_TYPES } from "@/lib/constants/jobs-and-applications";
import { idSchema, stringSchema } from "@/lib/schemas/common";
import { screeningQuestionApiSchema } from "@/lib/schemas/jobs-and-applications/screening-question";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

const idealAnswerSchema = z.object({ idealAnswer: stringSchema() });

export const jobProfileScreeningQuestionSchema = z
  .object({
    jobProfileScreeningQuestionId: idSchema({ required: false }),
    screeningQuestionId: idSchema({ name: "Screening question" }),
    question: stringSchema(),
    questionInputType: z.enum(JobScreeningQuestionInputTypeEnum),
    options: z.array(
      z.object({ value: stringSchema(), label: stringSchema() }),
    ),
    idealAnswers: z.array(idealAnswerSchema),
    isRange: z.boolean(),
    minValue: z
      .number()
      .int("Minimum value must be a whole number.")
      .min(0, "Minimum value cannot be negative.")
      .nullable(),
    maxValue: z
      .number()
      .int("Maximum value must be a whole number.")
      .min(0, "Maximum value cannot be negative.")
      .nullable(),
    dealBreaker: z.boolean(),
    isRequired: z.boolean(),
  })
  .superRefine(
    (
      { questionInputType, options, idealAnswers, isRange, minValue, maxValue },
      ctx,
    ) => {
      const isIdealAnswerMissing = !idealAnswers[0]?.idealAnswer;

      switch (questionInputType) {
        case JobScreeningQuestionInputTypeEnum.BOOLEAN:
        case JobScreeningQuestionInputTypeEnum.DATE:
          if (isIdealAnswerMissing) {
            ctx.addIssue({
              code: "custom",
              message: "Ideal answer is required.",
              path: ["idealAnswers"],
            });
          }
          break;
        case JobScreeningQuestionInputTypeEnum.NUMERIC:
          if (!isRange) {
            const idealAnswer = idealAnswers[0]?.idealAnswer;
            if (idealAnswer && !WHOLE_NUMBER_REGEX.test(idealAnswer)) {
              ctx.addIssue({
                code: "custom",
                message: "Ideal answer must be a whole number.",
                path: ["idealAnswers"],
              });
            }
            break;
          }
          if (minValue === null) {
            ctx.addIssue({
              code: "custom",
              message: "Minimum value is required.",
              path: ["minValue"],
            });
          }
          if (maxValue === null) {
            ctx.addIssue({
              code: "custom",
              message: "Maximum value is required.",
              path: ["maxValue"],
            });
          }
          if (minValue !== null && maxValue !== null && minValue > maxValue) {
            ctx.addIssue({
              code: "custom",
              message:
                "Maximum value must be greater than or equal to minimum.",
              path: ["maxValue"],
            });
          }
          break;
      }

      if (JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(questionInputType)) {
        const optionValues = new Set(options.map(({ value }) => value));
        if (
          idealAnswers.some(({ idealAnswer }) => !optionValues.has(idealAnswer))
        ) {
          ctx.addIssue({
            code: "custom",
            message: "Ideal answers must be from the available options.",
            path: ["idealAnswers"],
          });
        }
      }
    },
  );

export type JobProfileScreeningQuestionFormValues = z.input<
  typeof jobProfileScreeningQuestionSchema
>;

export const jobProfileScreeningQuestionApiSchema = z.object({
  jobProfileScreeningQuestionId: idSchema(),
  jobProfileId: idSchema(),
  screeningQuestionId: idSchema(),
  dealBreaker: z.boolean(),
  isRequired: z.boolean(),
  idealAnswers: z
    .array(idealAnswerSchema)
    .nullish()
    .transform((idealAnswers) => idealAnswers ?? []),
  minValue: z.number().nullish(),
  maxValue: z.number().nullish(),
  deactivatedAt: z.coerce.date().nullable(),
  screeningQuestion: screeningQuestionApiSchema,
});

export const jobProfileScreeningQuestionApiDataSchema = z.array(
  jobProfileScreeningQuestionApiSchema,
);

export type ApiJobProfileScreeningQuestion = z.infer<
  typeof jobProfileScreeningQuestionApiSchema
>;
export type JobProfileScreeningQuestionData = ApiJobProfileScreeningQuestion[];

export type JobProfileScreeningQuestionQueryParams = BaseApiQueryParams & {
  jobProfileId: string;
};
