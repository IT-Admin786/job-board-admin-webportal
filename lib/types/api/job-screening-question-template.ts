import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

export type JobScreeningQuestionTemplatePayload = {
  jobScreeningQuestionTypeId?: string;
  question: string;
  questionInputType: JobScreeningQuestionInputTypeEnum;
  dealBreaker: boolean;
  isRequired: boolean;
};

export type JobScreeningQuestionTemplateCreatePayload =
  JobScreeningQuestionTemplatePayload & {
    jobProfileId: string;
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

export type JobScreeningQuestionTemplateQueryParams = BaseApiQueryParams & {
  jobProfileId?: string;
};
