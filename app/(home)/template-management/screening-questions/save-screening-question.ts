import {
  createScreeningQuestion,
  createScreeningQuestionOption,
  deleteScreeningQuestionOption,
  updateScreeningQuestion,
  updateScreeningQuestionOption,
} from "@/lib/api/job-and-applications/screening-questions";
import { JOB_SCREENING_OPTION_RESPONSE_TYPES } from "@/lib/constants/jobs-and-applications";
import {
  ApiScreeningQuestionOption,
  ScreeningQuestionFormValues,
} from "@/lib/schemas/jobs-and-applications/screening-question";
import { getApiMessage } from "@/lib/utils";

interface ScreeningQuestionSaveResult {
  success: boolean;
  message: string;
  screeningQuestionId?: string;
}

async function getFirstFailure(requests: Promise<ApiResponse>[]) {
  const responses = await Promise.all(requests);
  return responses.find((response) => !response.success);
}

export async function saveScreeningQuestion(
  { options, ...screeningQuestion }: ScreeningQuestionFormValues,
  savedScreeningQuestionId?: string,
  savedOptions: ApiScreeningQuestionOption[] = [],
): Promise<ScreeningQuestionSaveResult> {
  const formOptions = JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
    screeningQuestion.inputType,
  )
    ? options
    : [];
  let questionResponse: ApiResponse<unknown>;
  let screeningQuestionId = savedScreeningQuestionId;
  const toResult = (response: ApiResponse<unknown>) => ({
    success: response.success,
    message: getApiMessage(response),
    screeningQuestionId,
  });

  if (screeningQuestionId) {
    const removeFailure = await getFirstFailure(
      savedOptions
        .filter(
          ({ screeningQuestionOptionId }) =>
            !formOptions.some(
              (option) =>
                option.screeningQuestionOptionId === screeningQuestionOptionId,
            ),
        )
        .map(({ screeningQuestionOptionId }) =>
          deleteScreeningQuestionOption(screeningQuestionOptionId),
        ),
    );
    if (removeFailure) return toResult(removeFailure);

    questionResponse = await updateScreeningQuestion({
      screeningQuestionId,
      screeningQuestion,
    });
  } else {
    const createResponse = await createScreeningQuestion(screeningQuestion);
    screeningQuestionId = createResponse.data?.screeningQuestionId;
    questionResponse = createResponse;
  }

  if (!questionResponse.success || !screeningQuestionId) {
    return toResult(questionResponse);
  }
  const questionId = screeningQuestionId;

  const optionFailure = await getFirstFailure(
    formOptions.flatMap(({ screeningQuestionOptionId, value, label }) => {
      const savedOption = savedOptions.find(
        (option) =>
          option.screeningQuestionOptionId === screeningQuestionOptionId,
      );

      if (!savedOption) {
        return createScreeningQuestionOption({
          screeningQuestionId: questionId,
          value,
          label,
        });
      }

      return savedOption.label === label && savedOption.value === value
        ? []
        : updateScreeningQuestionOption({
            screeningQuestionOptionId: savedOption.screeningQuestionOptionId,
            value,
            label,
          });
    }),
  );
  if (optionFailure) return toResult(optionFailure);

  return toResult(questionResponse);
}
