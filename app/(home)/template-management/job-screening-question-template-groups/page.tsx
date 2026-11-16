import { JobScreeningQuestionTemplateGroupList } from "@/app/(home)/template-management/job-screening-question-template-groups/job-screening-question-template-groups-list";

import { getJobScreeningQuestionTemplateGroups } from "@/lib/api/template-management/job-screening-question-template-groups";

interface PageProps {
  searchParams: Promise<BaseApiQueryParams>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getJobScreeningQuestionTemplateGroups({
    search,
    page,
    limit,
  });

  return <JobScreeningQuestionTemplateGroupList response={response} />;
}
