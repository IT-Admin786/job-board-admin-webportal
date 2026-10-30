import z from "zod";

import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications/jobs/job-screening-question";
import { JobScreeningResponseTypeEnum } from "@/lib/types/jobs-and-applications";

export const jobScreeningTestSchema = z.object({
  answers: z
    .array(z.union([z.string(), z.array(z.string())]))
    .superRefine((answers, ctx) => {
      answers.forEach((answer, index) => {
        const isAnswered = Array.isArray(answer)
          ? answer.length > 0
          : answer.trim().length > 0;
        if (!isAnswered) {
          ctx.addIssue({
            code: "custom",
            message: "This question requires an answer.",
            path: [index],
          });
        }
      });
    }),
});

export type JobScreeningTest = z.input<typeof jobScreeningTestSchema>;

export type JobScreeningAnswer = JobScreeningTest["answers"][number];

export interface JobScreeningQuestionResult {
  question: JobScreeningQuestion;
  answer: JobScreeningAnswer;
  isPassed: boolean;
}

export interface JobScreeningTestResult {
  results: JobScreeningQuestionResult[];
  passedCount: number;
  totalCount: number;
  score: number;
  isShortlisted: boolean;
}

export function getJobScreeningTestDefaultValues(
  questions: JobScreeningQuestion[],
): JobScreeningTest {
  return {
    answers: questions.map((question) =>
      question.responseType === JobScreeningResponseTypeEnum.CHECKBOX ? [] : "",
    ),
  };
}
