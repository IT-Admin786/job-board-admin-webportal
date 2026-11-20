import { notFound } from "next/navigation";

import { JobApplicationDetail } from "@/app/(home)/job-applications/[jobApplicationId]/job-application-detail";

import { getJobApplicationQuestionAnswers } from "@/lib/api/job-and-applications/job-application-question-answers";
import { getJobApplication } from "@/lib/api/job-and-applications/job-applications";
import { getJob } from "@/lib/api/job-and-applications/jobs/jobs";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";

interface PageProps {
  params: Promise<{ jobApplicationId: string }>;
}

export default async function Page({ params }: PageProps) {
  const { jobApplicationId } = await params;
  const response = await getJobApplication(jobApplicationId);

  if (!response.success || !response.data) {
    notFound();
  }

  const [answersResponse, jobResponse] = await Promise.all([
    getJobApplicationQuestionAnswers({
      jobApplicationId,
      limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
    }),
    getJob(response.data.jobId),
  ]);

  return (
    <JobApplicationDetail
      jobApplication={response.data}
      screeningQuestions={jobResponse.data?.screeningQuestions ?? []}
      screeningAnswers={answersResponse.data ?? []}
    />
  );
}
