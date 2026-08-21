import { StateList } from "@/app/(home)/master-management/state/state-list";

import { getStates } from "@/lib/api/master-management/states";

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
  const response = await getStates({ search, page, limit, status });

  return <StateList response={response} />;
}
