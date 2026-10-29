import { JobScreeningQuestionTypeFormValues } from "@/lib/schemas/jobs-and-applications/job-screening-question-type";

export type JobScreeningQuestionTypePutPayload = {
  jobScreeningQuestionTypeId: string;
  jobScreeningQuestionType: Partial<JobScreeningQuestionTypeFormValues>;
};
