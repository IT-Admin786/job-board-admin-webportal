import { CertificationAreaTypeList } from "@/app/(home)/master-management/certification-area-type/certification-area-type-list";

import { getCertificationAreaTypes } from "@/lib/api/master-management/certification-area-types/certification-area-types";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getCertificationAreaTypes({ search, page, limit });

  return <CertificationAreaTypeList response={response} />;
}
