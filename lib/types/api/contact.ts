import { CreateUpdateContact } from "@/lib/schemas/auth/contact";
import { GroupSnapshot } from "@/lib/types/api";

export type ContactPutPayload = {
  contactId: string;
  contact: Partial<CreateUpdateContact>;
};

export interface SyncContactStepPayload<T> extends GroupSnapshot<T> {
  contactId: string;
}
