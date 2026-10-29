import { JobScreeningQuestionTypeList } from "@/app/(home)/job-screening-question-types/job-screening-question-types-list";

import { getJobScreeningQuestionTypes } from "@/lib/api/job-and-applications/job-screening-question-types";

interface PageProps {
  searchParams: Promise<
    BaseApiQueryParams & {
      status?: string;
    }
  >;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status } = await searchParams;
  const response = await getJobScreeningQuestionTypes({
    search,
    page,
    limit,
    status,
  });

  return <JobScreeningQuestionTypeList response={response} />;
}
