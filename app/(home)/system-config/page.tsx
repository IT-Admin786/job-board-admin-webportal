import { ConfigList } from "@/app/(home)/system-config/config-list";

import { getSystemConfig } from "@/lib/api/system-config/system-config";
import { debugLog } from "@/lib/utils";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}
const SystemConfig = async ({ searchParams }: PageProps) => {
  const { search } = await searchParams;
  const response = await getSystemConfig({ search });
  debugLog.info(response);
  return <ConfigList configData={response.data || []} />;
};

export default SystemConfig;
