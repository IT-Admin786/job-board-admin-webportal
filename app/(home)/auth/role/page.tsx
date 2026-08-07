import { RoleList } from "@/app/(home)/auth/role/role-list";

import { getRoles } from "@/lib/api/auth/roles";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { page, limit, search } = await searchParams;
  const response = await getRoles({ page, limit, search });

  return <RoleList response={response} />;
}
