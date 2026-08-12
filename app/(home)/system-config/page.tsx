import { ConfigList } from "@/app/(home)/system-config/config-list";

import { getSystemConfig } from "@/lib/api/system-config/system-config";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}
const SystemConfig = async ({ searchParams }: PageProps) => {
  const { search } = await searchParams;
  const response = await getSystemConfig({ search });
  return (
    <>
      <div className="border-t text-foreground bg-background">
        <ConfigList configData={response.data || []} />
      </div>
    </>
  );
};

export default SystemConfig;
