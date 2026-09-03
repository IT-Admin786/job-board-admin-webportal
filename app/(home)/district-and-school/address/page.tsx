import { AddressList } from "@/app/(home)/district-and-school/address/address-list";

import { getAddresses } from "@/lib/api/district-and-school/address/address";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getAddresses({ search, page, limit });

  return <AddressList response={response} />;
}
