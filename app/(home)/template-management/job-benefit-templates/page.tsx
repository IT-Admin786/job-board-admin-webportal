import { JobBenefitTemplateList } from "@/app/(home)/template-management/job-benefit-templates/job-benefit-templates-list";

import { getJobBenefitTemplates } from "@/lib/api/template-management/job-benefit-templates";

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
  const response = await getJobBenefitTemplates({
    search,
    page,
    limit,
    status,
  });

  return <JobBenefitTemplateList response={response} />;
}
