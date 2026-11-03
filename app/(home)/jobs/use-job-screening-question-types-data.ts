import { useQuery } from "@tanstack/react-query";

import { getJobScreeningQuestionTypeOptions } from "@/lib/api/job-and-applications/job-screening-question-type-options";
import { getJobScreeningQuestionTypes } from "@/lib/api/job-and-applications/job-screening-question-types";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import { StatusEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils/common";

const activeQuery = {
  status: StatusEnum.ACTIVE,
  limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
};

export function useJobScreeningQuestionTypesData() {
  const { data: typesResponse } = useQuery({
    queryKey: ["job-screening-question-types", activeQuery],
    queryFn: () => getJobScreeningQuestionTypes(activeQuery),
  });
  const { data: typeOptionsResponse } = useQuery({
    queryKey: ["job-screening-question-type-options", activeQuery],
    queryFn: () => getJobScreeningQuestionTypeOptions(activeQuery),
  });
  const errorResponse = [typesResponse, typeOptionsResponse].find(
    (response) => response && !response.success,
  );

  return {
    types: typesResponse?.data ?? [],
    typeOptions: typeOptionsResponse?.data ?? [],
    error: errorResponse ? getApiMessage(errorResponse) : undefined,
  };
}
