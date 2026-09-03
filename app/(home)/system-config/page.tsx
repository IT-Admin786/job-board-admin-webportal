import { ConfigList } from "@/app/(home)/system-config/config-list";

import { getSystemConfig } from "@/lib/api/system-config/system-config";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getSystemConfig({ search, page, limit });

  return <ConfigList response={response} />;
}
