import { ScreeningQuestionFormValues } from "@/lib/schemas/jobs-and-applications/screening-question";

export type ScreeningQuestionPayload = Omit<
  ScreeningQuestionFormValues,
  "options"
>;

export type ScreeningQuestionPutPayload = {
  screeningQuestionId: string;
  screeningQuestion: ScreeningQuestionPayload;
};

export type ScreeningQuestionOptionCreatePayload = {
  screeningQuestionId: string;
  value: string;
  label: string;
};

export type ScreeningQuestionOptionPutPayload = {
  screeningQuestionOptionId: string;
  value: string;
  label: string;
};
