import { useQuery } from "@tanstack/react-query";

import { fetchAllPages } from "@/lib/api/common";
import { getScreeningQuestionsClient } from "@/lib/api/job-and-applications/screening-questions";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import { StatusEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils/common";

const questionQuery = { status: StatusEnum.ACTIVE };

export function useScreeningQuestionLibrary() {
  const { data: response } = useQuery({
    queryKey: ["screening-questions", questionQuery],
    queryFn: () =>
      fetchAllPages(
        (pageQuery) =>
          getScreeningQuestionsClient({ ...questionQuery, ...pageQuery }),
        JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
      ),
  });

  return {
    activeScreeningQuestions: response?.success ? (response.data ?? []) : [],
    error: response && !response.success ? getApiMessage(response) : undefined,
  };
}
