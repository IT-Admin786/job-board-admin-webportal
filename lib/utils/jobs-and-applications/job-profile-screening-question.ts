import {
  ApiJobProfileScreeningQuestion,
  JobProfileScreeningQuestionFormValues,
  ScreeningQuestionWithOptions,
} from "@/lib/schemas/jobs-and-applications";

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
  return jobProfileScreeningQuestions.flatMap(
    ({
      jobProfileScreeningQuestionId,
      screeningQuestionId,
      dealBreaker,
      isRequired,
    }) => {
      const screeningQuestion = screeningQuestions.find(
        (question) => question.screeningQuestionId === screeningQuestionId,
      );
      if (!screeningQuestion) return [];

      return {
        ...toScreeningQuestionFields(screeningQuestion),
        jobProfileScreeningQuestionId,
        dealBreaker,
        isRequired,
      };
    },
  );
}
