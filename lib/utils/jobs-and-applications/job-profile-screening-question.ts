import { UNAVAILABLE_SCREENING_QUESTION_TEXT } from "@/lib/constants/jobs-and-applications";
import {
  ApiJobProfileScreeningQuestion,
  JobProfileScreeningQuestionFormValues,
  ScreeningQuestionWithOptions,
} from "@/lib/schemas/jobs-and-applications";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";

function toScreeningQuestionFields({
  screeningQuestionId,
  question,
  inputType,
  options,
}: ScreeningQuestionWithOptions) {
  return {
    screeningQuestionId,
    question,
    questionInputType: inputType,
    options: options.map(({ value, label }) => ({ value, label })),
  };
}

export function getJobProfileScreeningQuestionFromScreeningQuestion(
  screeningQuestion: ScreeningQuestionWithOptions,
): JobProfileScreeningQuestionFormValues {
  return {
    ...toScreeningQuestionFields(screeningQuestion),
    dealBreaker: false,
    isRequired: true,
  };
}

export function toJobProfileScreeningQuestionFormValues(
  jobProfileScreeningQuestions: ApiJobProfileScreeningQuestion[],
  screeningQuestions: ScreeningQuestionWithOptions[],
): JobProfileScreeningQuestionFormValues[] {
  return jobProfileScreeningQuestions.map(
    ({
      jobProfileScreeningQuestionId,
      screeningQuestionId,
      dealBreaker,
      isRequired,
    }) => {
      const screeningQuestion = screeningQuestions.find(
        (question) => question.screeningQuestionId === screeningQuestionId,
      );

      return {
        ...(screeningQuestion
          ? toScreeningQuestionFields(screeningQuestion)
          : {
              screeningQuestionId,
              question: UNAVAILABLE_SCREENING_QUESTION_TEXT,
              questionInputType: JobScreeningQuestionInputTypeEnum.BOOLEAN,
              options: [],
            }),
        jobProfileScreeningQuestionId,
        dealBreaker,
        isRequired,
      };
    },
  );
}
