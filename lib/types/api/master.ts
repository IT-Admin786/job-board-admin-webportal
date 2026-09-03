import { MasterFormValues } from "@/lib/schemas/master-management/master";

export type MasterPutPayload = {
  masterId: string;
  master: Partial<MasterFormValues>;
};
