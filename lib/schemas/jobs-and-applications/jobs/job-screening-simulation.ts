import z from "zod";

import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications/jobs/job-screening-question";
import { JobScreeningResponseTypeEnum } from "@/lib/types/jobs-and-applications";

export const jobScreeningSimulationSchema = z.object({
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
            message: "Please enter or choose an answer for this question.",
            path: [index],
          });
        }
      });
    }),
});

export type JobScreeningSimulation = z.input<
  typeof jobScreeningSimulationSchema
>;

export type JobScreeningAnswer = JobScreeningSimulation["answers"][number];

export interface JobScreeningQuestionResult {
  question: JobScreeningQuestion;
  answer: JobScreeningAnswer;
  isMatch: boolean;
}

export interface JobScreeningSimulationResult {
  results: JobScreeningQuestionResult[];
  matchedCount: number;
  totalCount: number;
  score: number;
  isShortlisted: boolean;
}

export function getJobScreeningSimulationDefaultValues(
  questions: JobScreeningQuestion[],
): JobScreeningSimulation {
  return {
    answers: questions.map((question) =>
      question.responseType === JobScreeningResponseTypeEnum.CHECKBOX ? [] : "",
    ),
  };
}
