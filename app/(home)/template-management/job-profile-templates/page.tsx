import { JobProfileTemplateList } from "@/app/(home)/template-management/job-profile-templates/job-profile-templates-list";

import { getJobProfileTemplates } from "@/lib/api/template-management/job-profile-templates";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
    status?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status } = await searchParams;
  const response = await getJobProfileTemplates({
    search,
    page,
    limit,
    status,
  });

  return <JobProfileTemplateList response={response} />;
}
