import { notFound } from "next/navigation";

import { JobProfileQuestions } from "@/app/(home)/job-profiles/[jobProfileId]/questions/job-profile-questions";

import { fetchAllPages } from "@/lib/api/common";
import { getJobProfileScreeningQuestions } from "@/lib/api/job-and-applications/job-profile-screening-questions";
import { getJobProfileById } from "@/lib/api/job-and-applications/job-profiles";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import { idSchema } from "@/lib/schemas/common";

interface PageProps {
  params: Promise<{
    jobProfileId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { jobProfileId: jobProfileIdParam } = await params;
  const jobProfileIdResult = idSchema().safeParse(jobProfileIdParam);
  if (!jobProfileIdResult.success) notFound();

  const jobProfileId = jobProfileIdResult.data;
  const [jobProfileResponse, jobProfileQuestionsResponse] = await Promise.all([
    getJobProfileById(jobProfileId),
    fetchAllPages(
      (pageQuery) =>
        getJobProfileScreeningQuestions({ jobProfileId, ...pageQuery }),
      JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
    ),
  ]);

  return (
    <JobProfileQuestions
      jobProfileId={jobProfileId}
      jobProfileName={jobProfileResponse.data?.name}
      initialQuestionsResponse={jobProfileQuestionsResponse}
    />
  );
}
