import { SystemConfigInput } from "@/lib/schemas/config-schema/config-schema";

export type SystemConfigPutPayload = {
  systemConfigId: string;
  config: Partial<SystemConfigInput>;
};
