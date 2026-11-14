import { JobScreeningQuestionTemplateList } from "@/app/(home)/template-management/job-screening-question-templates/job-screening-question-templates-list";

import { getJobScreeningQuestionTemplates } from "@/lib/api/template-management/job-screening-question-templates";

interface PageProps {
  searchParams: Promise<BaseApiQueryParams>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getJobScreeningQuestionTemplates({
    search,
    page,
    limit,
  });

  return <JobScreeningQuestionTemplateList response={response} />;
}
