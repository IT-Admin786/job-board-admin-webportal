import { JobCategoryList } from "@/app/(home)/master-management/job-categories/job-categories-list";

import { getJobCategories } from "@/lib/api/master-management/job-categories/job-categories";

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
  const response = await getJobCategories({ search, page, limit, status });

  return <JobCategoryList response={response} />;
}
