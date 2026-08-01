import { getStates } from "@/lib/api/master-management/states";
import { StateListHeader } from "./state-list-header";
import { StateListTable } from "./state-list-table";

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
