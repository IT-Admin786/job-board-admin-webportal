import { notFound } from "next/navigation";

import { JobProfileQuestions } from "@/app/(home)/job-profiles/[jobProfileId]/questions/job-profile-questions";

import { getJobProfileById } from "@/lib/api/job-and-applications/job-profiles";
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
  const jobProfileResponse = await getJobProfileById(jobProfileId);

  return (
    <JobProfileQuestions
      jobProfileId={jobProfileId}
      jobProfileName={jobProfileResponse.data?.name}
    />
  );
}
