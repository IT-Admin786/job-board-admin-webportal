import { useQuery } from "@tanstack/react-query";

import {
  getScreeningQuestionOptionsClient,
  getScreeningQuestionsClient,
} from "@/lib/api/job-and-applications/screening-questions";
import {
  JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
  SCREENING_QUESTION_OPTIONS_FETCH_LIMIT,
} from "@/lib/constants/jobs-and-applications";
import { StatusEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils/common";
import { attachScreeningQuestionOptions } from "@/lib/utils/jobs-and-applications";

const questionQuery = {
  status: StatusEnum.ALL,
  limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
};
const optionQuery = { limit: SCREENING_QUESTION_OPTIONS_FETCH_LIMIT };

export function useScreeningQuestionLibrary() {
  const { data: screeningQuestionsResponse } = useQuery({
    queryKey: ["screening-questions", questionQuery],
    queryFn: () => getScreeningQuestionsClient(questionQuery),
  });
  const { data: optionsResponse } = useQuery({
    queryKey: ["screening-question-options", optionQuery],
    queryFn: () => getScreeningQuestionOptionsClient(optionQuery),
  });
  const errorResponse = [screeningQuestionsResponse, optionsResponse].find(
    (response) => response && !response.success,
  );

  const isLibraryReady = Boolean(
    screeningQuestionsResponse?.success && optionsResponse?.success,
  );
  const screeningQuestions = isLibraryReady
    ? attachScreeningQuestionOptions(
        screeningQuestionsResponse?.data ?? [],
        optionsResponse?.data ?? [],
      )
    : [];

  return {
    isLibraryReady,
    screeningQuestions,
    activeScreeningQuestions: screeningQuestions.filter(
      ({ deactivatedAt }) => !deactivatedAt,
    ),
    error: errorResponse ? getApiMessage(errorResponse) : undefined,
  };
}
