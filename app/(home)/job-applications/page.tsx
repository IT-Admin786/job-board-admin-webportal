import { JobApplicationList } from "@/app/(home)/job-applications/job-application-list";

import { getJobApplications } from "@/lib/api/job-and-applications/job-applications";
import { JobApplicationQueryParams } from "@/lib/types/api/job-application";

type PageProps = {
  searchParams: Promise<JobApplicationQueryParams>;
};

export default async function JobApplicationsPage({ searchParams }: PageProps) {
  const { page, limit, search, status, jobId, contactId } = await searchParams;
  const response = await getJobApplications({
    page,
    limit,
    search,
    status,
    jobId,
    contactId,
  });

  return <JobApplicationList response={response} />;
}
