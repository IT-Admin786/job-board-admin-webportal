import { GroupSnapshot } from "@/lib/api/common";
import { CreateUpdateContact } from "@/lib/schemas/auth/contact";

export type ContactPutPayload = {
  contactId: string;
  contact: Partial<CreateUpdateContact>;
};

export interface SyncContactStepPayload<T> extends GroupSnapshot<T> {
  contactId: string;
}
