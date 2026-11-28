import { ScreeningQuestionCategoryList } from "@/app/(home)/screening-question-categories/screening-question-categories-list";

import { getScreeningQuestionCategories } from "@/lib/api/job-and-applications/screening-question-categories";

interface PageProps {
  searchParams: Promise<
    BaseApiQueryParams & {
      status?: string;
    }
  >;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status } = await searchParams;
  const response = await getScreeningQuestionCategories({
    search,
    page,
    limit,
    status,
  });

  return <ScreeningQuestionCategoryList response={response} />;
}
