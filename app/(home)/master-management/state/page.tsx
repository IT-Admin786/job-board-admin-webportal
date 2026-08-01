import { StateListHeader } from "@/app/(home)/master-management/state/state-list-header";
import { StateListTable } from "@/app/(home)/master-management/state/state-list-table";

import { getStates } from "@/lib/api/master-management/states";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search } = await searchParams;
  const response = await getStates({ search });

  return (
    <>
      <StateListHeader />
      <StateListTable statesData={response.data || []} />
    </>
  );
}
