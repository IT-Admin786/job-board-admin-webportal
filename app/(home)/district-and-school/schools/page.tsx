import { SchoolList } from "@/app/(home)/district-and-school/schools/school-list";

import { getSchools } from "@/lib/api/district-and-school/school";

interface PageProps {
  searchParams: Promise<BaseApiQueryParams>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getSchools({ search, page, limit });

  return <SchoolList response={response} />;
}
