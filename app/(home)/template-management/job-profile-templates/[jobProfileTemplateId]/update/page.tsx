import { notFound } from "next/navigation";

import { JobProfileTemplateForm } from "@/app/(home)/template-management/job-profile-templates/job-profile-templates-form";

import { getJobProfileTemplateById } from "@/lib/api/template-management/job-profile-templates";

interface PageProps {
  params: Promise<{
    jobProfileTemplateId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { jobProfileTemplateId } = await params;
  const response = await getJobProfileTemplateById(jobProfileTemplateId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <JobProfileTemplateForm defaultValues={response.data} />;
}
