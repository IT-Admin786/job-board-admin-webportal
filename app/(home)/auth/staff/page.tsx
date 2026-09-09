import { StaffList } from "@/app/(home)/auth/staff/staff-list";

import { getStaffs } from "@/lib/api/auth/staffs";

interface PageProps {
  searchParams: Promise<BaseApiQueryParams>;
}

export default async function Page({ searchParams }: PageProps) {
  const { page, limit, search, status } = await searchParams;
  const response = await getStaffs({ page, limit, search, status });

  return <StaffList response={response} />;
}
