import { JobProfileList } from "@/app/(home)/job-profiles/job-profiles-list";

import { getJobProfiles } from "@/lib/api/job-and-applications/job-profiles";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
    status?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status } = await searchParams;
  const response = await getJobProfiles({ search, page, limit, status });

  return <JobProfileList response={response} />;
}
