import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

export type JobScreeningQuestionTemplatePayload = {
  jobScreeningQuestionTypeId?: string;
  question: string;
  questionInputType: JobScreeningQuestionInputTypeEnum;
  dealBreaker: boolean;
  isRequired: boolean;
  score: number;
};

export type JobScreeningQuestionTemplatePutPayload = {
  jobScreeningQuestionTemplateId: string;
  jobScreeningQuestionTemplate: JobScreeningQuestionTemplatePayload;
};

export type JobScreeningQuestionOptionTemplateCreatePayload = {
  jobScreeningQuestionTemplateId: string;
  value: string;
  label: string;
};

export type JobScreeningQuestionOptionTemplatePutPayload = {
  jobScreeningQuestionOptionTemplateId: string;
  label: string;
};

export type JobScreeningTemplateIdealAnswerCreatePayload = {
  jobScreeningQuestionTemplateId: string;
  idealAnswer: string;
};
