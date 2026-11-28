export type JobProfileScreeningQuestionPayload = {
  jobProfileId: string;
  screeningQuestionId: string;
  dealBreaker: boolean;
  isRequired: boolean;
};

export type JobProfileScreeningQuestionPutPayload = {
  jobProfileScreeningQuestionId: string;
  jobProfileScreeningQuestion: JobProfileScreeningQuestionPayload;
};
