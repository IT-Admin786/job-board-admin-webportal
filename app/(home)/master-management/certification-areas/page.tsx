import { CertificationAreaList } from "@/app/(home)/master-management/certification-areas/certification-areas-list";

import { getCertificationAreas } from "@/lib/api/master-management/certification-areas/certification-areas";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getCertificationAreas({ search, page, limit });

  return <CertificationAreaList response={response} />;
}
