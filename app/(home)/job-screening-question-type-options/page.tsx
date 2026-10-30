import { JobScreeningQuestionTypeOptionList } from "@/app/(home)/job-screening-question-type-options/job-screening-question-type-options-list";

import {
  getJobScreeningQuestionTypeOptions,
  getJobScreeningQuestionTypes,
} from "@/lib/api/job-and-applications";
import { JobScreeningQuestionTypeOptionQueryParams } from "@/lib/schemas/jobs-and-applications/job-screening-question-type-option";

interface PageProps {
  searchParams: Promise<JobScreeningQuestionTypeOptionQueryParams>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status, jobScreeningQuestionTypeId } =
    await searchParams;
  const [response, questionTypesResponse] = await Promise.all([
    getJobScreeningQuestionTypeOptions({
      search,
      page,
      limit,
      status,
      jobScreeningQuestionTypeId,
    }),
    getJobScreeningQuestionTypes({ limit: "100" }),
  ]);

  return (
    <JobScreeningQuestionTypeOptionList
      response={response}
      questionTypes={questionTypesResponse.data ?? []}
    />
  );
}
