import ConfigListHeader from "@/app/(home)/system-config/config-list-header";
import { ConfigListTable } from "@/app/(home)/system-config/config-list-table";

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
      <div className="p-4 border-t text-foreground bg-background">
        <ConfigListHeader />
        <ConfigListTable configData={response.data || []} />
      </div>
    </>
  );
};

export default SystemConfig;
