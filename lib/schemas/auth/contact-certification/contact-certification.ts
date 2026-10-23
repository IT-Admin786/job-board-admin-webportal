import z from "zod";

import { ALLOWED_NAME_REGEX } from "@/lib/constants";
import {
  dateStringSchema,
  descriptionSchema,
  idSchema,
  nameSchema,
} from "@/lib/schemas/common";

export const contactCertificationSchema = z.object({
  contactId: idSchema({ required: true }),
  certificationAreaId: idSchema({ name: "Certification area", required: true }),
  certificationArea: z.string().nullish(),
  certificateId: nameSchema({
    name: "Certificate ID",
    required: false,
    regex: ALLOWED_NAME_REGEX,
  }),
  issueDate: dateStringSchema({ name: "Issue date", required: false }),
  expirationDate: dateStringSchema({
    name: "Expiration date",
    required: false,
  }),
  doesNotExpire: z.boolean().nullish(),
  address: descriptionSchema({ name: "Issuing address" }),
});

export type ContactCertification = z.input<typeof contactCertificationSchema>;

export const contactCertificationDefaultValues: ContactCertification = {
  contactId: "",
  certificationAreaId: "",
  certificationArea: null,
  certificateId: null,
  issueDate: null,
  expirationDate: null,
  doesNotExpire: false,
  address: null,
};

// Certifications imported from resumes can have a free-text area without an id.
export const contactCertificationApiSchema = contactCertificationSchema.extend({
  contactCertificationId: idSchema({
    name: "Contact certification id",
    required: true,
  }),
  certificationAreaId: idSchema({
    name: "Certification area",
    required: false,
  }),
});

export const contactCertificationApiDataSchema = z.array(
  contactCertificationApiSchema,
);

export type ApiContactCertification = z.infer<
  typeof contactCertificationApiSchema
>;
