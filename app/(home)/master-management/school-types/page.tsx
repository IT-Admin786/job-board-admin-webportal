import { SchoolTypeList } from "@/app/(home)/master-management/school-types/school-types-list";

import { getSchoolTypes } from "@/lib/api/master-management/school-types/school-types";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getSchoolTypes({ search, page, limit });

  return <SchoolTypeList response={response} />;
}
