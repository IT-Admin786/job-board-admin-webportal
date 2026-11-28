import { ScreeningQuestionCategoryFormValues } from "@/lib/schemas/jobs-and-applications/screening-question-category";

export type ScreeningQuestionCategoryPutPayload = {
  screeningQuestionCategoryId: string;
  screeningQuestionCategory: Partial<ScreeningQuestionCategoryFormValues>;
};
