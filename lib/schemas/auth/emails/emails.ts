import z from "zod";

import { emailSchema, idSchema } from "@/lib/schemas/common";
import { EmailTypeEnum } from "@/lib/types";

export const emailsSchema = z.object({
  email: emailSchema,
  emailType: z.enum(EmailTypeEnum).default(EmailTypeEnum.UNKNOWN),
  contactId: idSchema({ required: true }),
  verified: z.boolean().default(false),
});

export type Emails = z.input<typeof emailsSchema>;

export const emailsDefaultValues: Emails = {
  email: "",
  emailType: EmailTypeEnum.UNKNOWN,
  contactId: "",
  verified: false,
};

export const emailsApiSchema = emailsSchema
  .omit({
    verified: true,
  })
  .extend({
    emailId: z.uuid(),
    verifiedAt: z.coerce.date().nullable(),
  });

export const emailsApiDataSchema = z.array(emailsApiSchema);

export type ApiEmails = z.infer<typeof emailsApiSchema>;
