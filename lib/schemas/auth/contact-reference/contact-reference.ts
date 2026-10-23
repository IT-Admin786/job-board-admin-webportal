import z from "zod";

import { ALLOWED_NAME_REGEX } from "@/lib/constants";
import {
  contactAddressDefaultValues,
  contactAddressSchema,
  locationApiSchema,
} from "@/lib/schemas/auth/contact-address";
import {
  dateStringSchema,
  emailSchema,
  idSchema,
  mobileNumberSchema,
  nameSchema,
  urlSchema,
} from "@/lib/schemas/common";

// A reference carries a full address, the same as the backend entity.
export const contactReferenceSchema = contactAddressSchema.extend({
  firstName: nameSchema({ name: "First name", required: true }),
  lastName: nameSchema({ name: "Last name", required: true }),
  title: nameSchema({
    name: "Title",
    required: true,
    regex: ALLOWED_NAME_REGEX,
  }),
  relationship: nameSchema({
    name: "Relationship",
    required: true,
    regex: ALLOWED_NAME_REGEX,
  }),
  email: emailSchema,
  mobile: mobileNumberSchema({ name: "Mobile" }),
  fromDate: dateStringSchema({ name: "From date" }),
  toDate: dateStringSchema({ name: "To date" }),
  referenceLetter: urlSchema({ name: "Reference letter URL", required: false }),
});

export type ContactReference = z.input<typeof contactReferenceSchema>;

export const contactReferenceDefaultValues: ContactReference = {
  ...contactAddressDefaultValues,
  firstName: "",
  lastName: "",
  title: "",
  relationship: "",
  email: "",
  mobile: "",
  fromDate: "",
  toDate: "",
  referenceLetter: null,
};

export const contactReferenceApiSchema = contactReferenceSchema.extend({
  contactReferenceId: idSchema({
    name: "Contact reference id",
    required: true,
  }),
  location: locationApiSchema.nullish(),
});

export const contactReferenceApiDataSchema = z.array(contactReferenceApiSchema);

export type ApiContactReference = z.infer<typeof contactReferenceApiSchema>;
