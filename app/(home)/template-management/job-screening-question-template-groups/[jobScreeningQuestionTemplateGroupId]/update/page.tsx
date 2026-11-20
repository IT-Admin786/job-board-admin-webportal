import { notFound } from "next/navigation";

import { JobScreeningQuestionTemplateGroupForm } from "@/app/(home)/template-management/job-screening-question-template-groups/job-screening-question-template-group-form";

import { getJobScreeningQuestionTemplateGroupById } from "@/lib/api/template-management/job-screening-question-template-groups";

interface PageProps {
  params: Promise<{
    jobScreeningQuestionTemplateGroupId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { jobScreeningQuestionTemplateGroupId } = await params;
  const response = await getJobScreeningQuestionTemplateGroupById(
    jobScreeningQuestionTemplateGroupId,
  );

  if (!response.success || !response.data) {
    notFound();
  }

  return (
    <JobScreeningQuestionTemplateGroupForm defaultValues={response.data} />
  );
}
