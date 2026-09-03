import { StateList } from "@/app/(home)/master-management/state/state-list";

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
      <StateList statesData={response.data || []} />
    </>
  );
}
