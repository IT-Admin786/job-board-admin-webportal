import { ScreeningQuestionList } from "@/app/(home)/template-management/screening-questions/screening-questions-list";

import { getScreeningQuestions } from "@/lib/api/job-and-applications/screening-questions";

interface PageProps {
  searchParams: Promise<
    BaseApiQueryParams & {
      status?: string;
    }
  >;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status } = await searchParams;
  const response = await getScreeningQuestions({
    search,
    page,
    limit,
    status,
  });

  return <ScreeningQuestionList response={response} />;
}
