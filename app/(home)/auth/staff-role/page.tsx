import { StaffRoleList } from "@/app/(home)/auth/staff-role/staff-role-list";

import { getStaffRoles } from "@/lib/api/auth/staff-roles";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
    status?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { page, limit, search, status } = await searchParams;
  const response = await getStaffRoles({ page, limit, search, status });

  return <StaffRoleList response={response} />;
}
