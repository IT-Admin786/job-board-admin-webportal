import { BenefitList } from "@/app/(home)/master-management/benefit/benefit-list";

import { getBenefits } from "@/lib/api/master-management/benefits/benefits";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getBenefits({ search, page, limit });

  return <BenefitList response={response} />;
}
