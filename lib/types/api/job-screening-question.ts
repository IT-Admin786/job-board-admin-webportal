import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

export type JobScreeningQuestionPayload = {
  jobScreeningQuestionTypeId?: string;
  question: string;
  questionInputType: JobScreeningQuestionInputTypeEnum;
  dealBreaker: boolean;
  isRequired: boolean;
};

export type JobScreeningQuestionCreatePayload = JobScreeningQuestionPayload & {
  jobId: string;
};

export type JobScreeningQuestionPutPayload = {
  jobScreeningQuestionId: string;
  jobScreeningQuestion: JobScreeningQuestionPayload;
};

export type JobScreeningQuestionOptionPayload = {
  jobScreeningQuestionId: string;
  value: string;
  label: string;
};

export type JobScreeningIdealAnswerPayload = {
  jobScreeningQuestionId: string;
  idealAnswer: string;
};
