"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { getStates } from "@/lib/api/master-management/states";
import { StateListHeader } from "./state-list-header";
import { StateListTable } from "./state-list-table";

function StatePage() {
  const search = useSearchParams().get("search") ?? "";

  const { data: states = [] } = useQuery({
    queryKey: ["states", search],
    queryFn: async () => (await getStates({ search })).data ?? [],
  });

  return (
    <>
      <StateListHeader />
      <StateListTable statesData={states} />
    </>
  );
}

export default function Page() {
  return (
    <Suspense>
      <StatePage />
    </Suspense>
  );
}
