import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";

export type JobScreeningQuestionPayload = Omit<
  JobScreeningQuestion,
  "jobScreeningQuestionId"
>;

export type JobScreeningQuestionCreatePayload = JobScreeningQuestionPayload & {
  jobId: string;
};

export type JobScreeningQuestionPutPayload = {
  jobScreeningQuestionId: string;
  jobScreeningQuestion: JobScreeningQuestionPayload;
};
