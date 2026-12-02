export type JobProfileScreeningQuestionPayload = {
  jobProfileId: string;
  screeningQuestionId: string;
  dealBreaker: boolean;
  isRequired: boolean;
  idealAnswers: string[];
  minValue?: number | null;
  maxValue?: number | null;
};

export type JobProfileScreeningQuestionPutPayload = {
  jobProfileScreeningQuestionId: string;
  jobProfileScreeningQuestion: JobProfileScreeningQuestionPayload;
};
