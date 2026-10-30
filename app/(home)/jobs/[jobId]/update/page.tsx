import { notFound } from "next/navigation";

import { getJobScreeningQuestionsData } from "@/app/(home)/jobs/get-job-screening-questions-data";
import { JobPostForm } from "@/app/(home)/jobs/job-post-form";

import { getJob } from "@/lib/api/job-and-applications/jobs/jobs";

interface PageProps {
  params: Promise<{
    jobId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { jobId } = await params;
  const [response, screeningQuestionsData] = await Promise.all([
    getJob(jobId),
    getJobScreeningQuestionsData(jobId),
  ]);

  if (!response.success || !response.data) {
    notFound();
  }

  return (
    <JobPostForm
      job={response.data}
      screeningQuestionsData={screeningQuestionsData}
    />
  );
}
