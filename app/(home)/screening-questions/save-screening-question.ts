import {
  createScreeningQuestion,
  createScreeningQuestionOption,
  deleteScreeningQuestionOption,
  getScreeningQuestionOptionsClient,
  updateScreeningQuestion,
  updateScreeningQuestionOption,
} from "@/lib/api/job-and-applications/screening-questions";
import {
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  SCREENING_QUESTION_OPTIONS_FETCH_LIMIT,
} from "@/lib/constants/jobs-and-applications";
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

type ScreeningQuestionFormOption =
  ScreeningQuestionFormValues["options"][number];

async function getFirstFailure(requests: Promise<ApiResponse>[]) {
  const responses = await Promise.all(requests);
  return responses.find((response) => !response.success);
}

function matchPersistedOptions(
  formOptions: ScreeningQuestionFormOption[],
  persistedOptions: ApiScreeningQuestionOption[],
) {
  const findById = (screeningQuestionOptionId?: string | null) =>
    persistedOptions.find(
      (option) =>
        option.screeningQuestionOptionId === screeningQuestionOptionId,
    );
  const claimedIds = new Set(
    formOptions.flatMap(
      ({ screeningQuestionOptionId }) =>
        findById(screeningQuestionOptionId)?.screeningQuestionOptionId ?? [],
    ),
  );

  return formOptions.map((option) => {
    const persistedById = findById(option.screeningQuestionOptionId);
    if (persistedById) return { option, persistedOption: persistedById };

    const persistedByValue = persistedOptions.find(
      ({ screeningQuestionOptionId, value }) =>
        value === option.value && !claimedIds.has(screeningQuestionOptionId),
    );
    if (persistedByValue) {
      claimedIds.add(persistedByValue.screeningQuestionOptionId);
    }
    return { option, persistedOption: persistedByValue };
  });
}

export async function saveScreeningQuestion(
  { options, ...screeningQuestion }: ScreeningQuestionFormValues,
  savedScreeningQuestionId?: string,
): Promise<ScreeningQuestionSaveResult> {
  const formOptions = JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
    screeningQuestion.inputType,
  )
    ? options
    : [];
  let screeningQuestionId = savedScreeningQuestionId;
  const toResult = (response: ApiResponse<unknown>) => ({
    success: response.success,
    message: getApiMessage(response),
    screeningQuestionId,
  });

  let questionResponse: ApiResponse<unknown>;

  if (screeningQuestionId) {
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

  const persistedOptionsResponse = await getScreeningQuestionOptionsClient({
    screeningQuestionId: questionId,
    limit: SCREENING_QUESTION_OPTIONS_FETCH_LIMIT,
  });
  if (!persistedOptionsResponse.success) {
    return toResult(persistedOptionsResponse);
  }
  const persistedOptions = persistedOptionsResponse.data ?? [];
  const matchedOptions = matchPersistedOptions(formOptions, persistedOptions);

  const removeFailure = await getFirstFailure(
    persistedOptions
      .filter(
        ({ screeningQuestionOptionId }) =>
          !matchedOptions.some(
            ({ persistedOption }) =>
              persistedOption?.screeningQuestionOptionId ===
              screeningQuestionOptionId,
          ),
      )
      .map(({ screeningQuestionOptionId }) =>
        deleteScreeningQuestionOption(screeningQuestionOptionId),
      ),
  );
  if (removeFailure) return toResult(removeFailure);

  const optionFailure = await getFirstFailure(
    matchedOptions.flatMap(({ option: { value, label }, persistedOption }) => {
      if (!persistedOption) {
        return createScreeningQuestionOption({
          screeningQuestionId: questionId,
          value,
          label,
        });
      }

      return persistedOption.label === label && persistedOption.value === value
        ? []
        : updateScreeningQuestionOption({
            screeningQuestionOptionId:
              persistedOption.screeningQuestionOptionId,
            value,
            label,
          });
    }),
  );
  if (optionFailure) return toResult(optionFailure);

  return toResult(questionResponse);
}
