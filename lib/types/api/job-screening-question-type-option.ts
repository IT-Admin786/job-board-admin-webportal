import { JobScreeningQuestionTypeOptionFormValues } from "@/lib/schemas/jobs-and-applications/job-screening-question-type-option";

export type JobScreeningQuestionTypeOptionPutPayload = {
  jobScreeningQuestionTypeOptionId: string;
  jobScreeningQuestionTypeOption: Partial<JobScreeningQuestionTypeOptionFormValues>;
};
