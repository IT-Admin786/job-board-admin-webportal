export type JobScreeningQuestionTemplateGroupPayload = {
  name: string;
  description?: string | null;
};

export type JobScreeningQuestionTemplateGroupCreatePayload =
  JobScreeningQuestionTemplateGroupPayload & {
    jobProfileId: string;
  };

export type JobScreeningQuestionTemplateGroupPutPayload = {
  jobScreeningQuestionTemplateGroupId: string;
  jobScreeningQuestionTemplateGroup: JobScreeningQuestionTemplateGroupPayload;
};

export type JobScreeningQuestionTemplateGroupItemCreatePayload = {
  jobScreeningQuestionTemplateGroupId: string;
  jobScreeningQuestionTemplateId: string;
};
