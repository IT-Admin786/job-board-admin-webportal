import { BenefitList } from "@/app/(home)/master-management/benefit/benefit-list";

import { getBenefits } from "@/lib/api/master-management/benefits/benefits";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}

const page = async ({ searchParams }: PageProps) => {
  const { search } = await searchParams;
  const response = await getBenefits({ search });

  return <BenefitList benefitsData={response.data || []} />;
};

export default page;
