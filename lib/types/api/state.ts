import { StateFormValues } from "@/lib/schemas/master-management/state";

export type StatePutPayload = {
  stateId: number;
  state: Partial<StateFormValues>;
};
