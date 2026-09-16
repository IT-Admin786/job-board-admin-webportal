import { notFound } from "next/navigation";

import { JobBenefitTemplateForm } from "@/app/(home)/template-management/job-benefit-templates/job-benefit-templates-form";

import { getJobBenefitTemplateById } from "@/lib/api/template-management/job-benefit-templates";

interface PageProps {
  params: Promise<{
    jobBenefitTemplateId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { jobBenefitTemplateId } = await params;
  const response = await getJobBenefitTemplateById(jobBenefitTemplateId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <JobBenefitTemplateForm defaultValues={response.data} />;
}
