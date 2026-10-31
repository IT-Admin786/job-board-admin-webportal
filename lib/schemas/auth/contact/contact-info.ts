import z from "zod";

import { ApiContact } from "@/lib/schemas/auth/contact/contact";
import { ApiEmails, emailsSchema } from "@/lib/schemas/auth/emails";
import {
  ApiMobiles,
  mobileNumbersSchema,
} from "@/lib/schemas/auth/mobile-numbers";
import { uniqueValues } from "@/lib/schemas/common";
import { AllFields, EmailTypeEnum, MobileTypeEnum } from "@/lib/types";

export const contactEmailSchema = emailsSchema.extend({
  emailId: z.uuid().optional(),
});

export type ContactEmail = z.input<typeof contactEmailSchema>;

export const contactMobileSchema = mobileNumbersSchema.extend({
  mobileId: z.uuid().optional(),
});

export type ContactMobile = z.input<typeof contactMobileSchema>;

export const contactInfoSchema = z.object({
  emails: z
    .array(contactEmailSchema)
    .min(1, "At least one email is required")
    .superRefine(
      uniqueValues<ContactEmail>(
        (item) => item.email,
        "email",
        "This email is already added",
      ),
    ),
  mobiles: z
    .array(contactMobileSchema)
    .superRefine(
      uniqueValues<ContactMobile>(
        (item) => item.mobile,
        "mobile",
        "This phone number is already added",
      ),
    ),
});

export type ContactInfo = z.input<typeof contactInfoSchema>;

export const getContactEmailDefaultValues = (
  contactId: string,
): ContactEmail => ({
  email: "",
  emailType: EmailTypeEnum.PERSONAL,
  contactId,
  verified: false,
});

export const getContactMobileDefaultValues = (
  contactId: string,
): ContactMobile => ({
  mobile: "",
  mobileType: MobileTypeEnum.PERSONAL,
  contactId,
  verified: false,
});

export const toContactEmail = (
  { emailId, email, emailType, verifiedAt }: ApiEmails,
  contactId: string,
): AllFields<ContactEmail> => ({
  emailId,
  email,
  emailType,
  contactId,
  verified: Boolean(verifiedAt),
});

export const toContactMobile = (
  { mobileId, mobile, mobileType, verifiedAt }: ApiMobiles,
  contactId: string,
): AllFields<ContactMobile> => ({
  mobileId,
  mobile,
  mobileType,
  contactId,
  verified: Boolean(verifiedAt),
});

export const getContactInfoDefaultValues = (
  contactId: string,
  contact?: ApiContact,
): ContactInfo => ({
  emails: contact?.emails?.length
    ? contact.emails.map((email) => toContactEmail(email, contactId))
    : [getContactEmailDefaultValues(contactId)],
  mobiles: contact?.mobiles?.length
    ? contact.mobiles.map((mobile) => toContactMobile(mobile, contactId))
    : [getContactMobileDefaultValues(contactId)],
});
