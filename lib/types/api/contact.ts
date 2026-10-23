import { CreateUpdateContact } from "@/lib/schemas/auth/contact";

export type ContactPutPayload = {
  contactId: string;
  contact: Partial<CreateUpdateContact>;
};
