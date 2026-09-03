import { JobList } from "@/app/(home)/jobs/job-list";

import { getJobs } from "@/lib/api/job-and-applications/jobs/jobs";

type PageProps = {
  searchParams: Promise<{
    limit?: string;
    page?: string;
    search?: string;
    status?: string;
  }>;
};

export default async function JobsPage({ searchParams }: PageProps) {
  const { page, limit, search, status } = await searchParams;
  const response = await getJobs({ page, limit, search, status });

  return <JobList response={response} />;
}
