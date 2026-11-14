import { EmailTemplateFormValues } from "@/lib/schemas/template-management/email-template";

export type EmailTemplatePutPayload = {
  emailTemplateId: string;
  emailTemplate: Partial<EmailTemplateFormValues>;
};
