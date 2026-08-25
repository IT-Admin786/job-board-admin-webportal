import { MasterList } from "@/app/(home)/master-management/master/master-list";

import { getMasters } from "@/lib/api/master-management/masters/masters";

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
  const response = await getMasters({ search, page, limit, status });

  return <MasterList response={response} />;
}
