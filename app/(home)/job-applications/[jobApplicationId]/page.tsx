import { notFound } from "next/navigation";

import { JobApplicationDetail } from "@/app/(home)/job-applications/[jobApplicationId]/job-application-detail";

import { getJobApplication } from "@/lib/api/job-and-applications/job-applications";

interface PageProps {
  params: Promise<{ jobApplicationId: string }>;
}

export default async function Page({ params }: PageProps) {
  const { jobApplicationId } = await params;
  const response = await getJobApplication(jobApplicationId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <JobApplicationDetail jobApplication={response.data} />;
}
