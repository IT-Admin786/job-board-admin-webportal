import z from "zod";

import {
  ApiContactCertification,
  contactCertificationDefaultValues,
  contactCertificationSchema,
} from "@/lib/schemas/auth/contact-certification";
import {
  ApiContactEducation,
  contactEducationDefaultValues,
  contactEducationSchema,
} from "@/lib/schemas/auth/contact-education";
import { idSchema } from "@/lib/schemas/common";
import { AllFields } from "@/lib/types";
import { isDateBefore } from "@/lib/utils";

export const contactEducationRowSchema = contactEducationSchema.extend({
  contactEducationId: idSchema({ required: false }),
});

export type ContactEducationRow = z.input<typeof contactEducationRowSchema>;

export const contactCertificationRowSchema = contactCertificationSchema.extend({
  contactCertificationId: idSchema({ required: false }),
});

export type ContactCertificationRow = z.input<
  typeof contactCertificationRowSchema
>;

export const contactEducationInfoSchema = z.object({
  educations: z
    .array(contactEducationRowSchema)
    .superRefine((educations, ctx) => {
      const pursuingIndexes = educations.flatMap((education, index) =>
        education.isCurrentlyPersuing ? [index] : [],
      );

      pursuingIndexes.slice(1).forEach((index) => {
        ctx.addIssue({
          code: "custom",
          message: "Only one education can be currently pursuing.",
          path: [index, "isCurrentlyPersuing"],
        });
      });
    }),
  certifications: z.array(
    contactCertificationRowSchema.superRefine((certification, ctx) => {
      if (
        !certification.doesNotExpire &&
        isDateBefore(certification.expirationDate, certification.issueDate)
      ) {
        ctx.addIssue({
          code: "custom",
          message: "Expiration date must be after the issue date.",
          path: ["expirationDate"],
        });
      }
    }),
  ),
});

export type ContactEducationInfo = z.input<typeof contactEducationInfoSchema>;

export const getContactEducationRowDefaultValues = (
  contactId: string,
): ContactEducationRow => ({
  ...contactEducationDefaultValues,
  contactId,
});

export const getContactCertificationRowDefaultValues = (
  contactId: string,
): ContactCertificationRow => ({
  ...contactCertificationDefaultValues,
  contactId,
});

export const toContactEducationRow = (
  education: ApiContactEducation,
): AllFields<ContactEducationRow> => ({
  contactEducationId: education.contactEducationId,
  contactId: education.contactId,
  educationLevel: education.educationLevel,
  nameOfSchool: education.nameOfSchool,
  typeOfSchoolId: education.typeOfSchoolId,
  typeOfSchool: education.typeOfSchool,
  degree: education.degree,
  gpa: education.gpa,
  address: education.address,
  state: education.state,
  graduationDate: education.graduationDate,
  isCurrentlyPersuing: education.isCurrentlyPersuing,
});

export const toContactCertificationRow = (
  certification: ApiContactCertification,
): AllFields<ContactCertificationRow> => ({
  contactCertificationId: certification.contactCertificationId,
  contactId: certification.contactId,
  certificationAreaId: certification.certificationAreaId ?? "",
  certificationArea: certification.certificationArea,
  certificateId: certification.certificateId,
  issueDate: certification.issueDate,
  expirationDate: certification.expirationDate,
  doesNotExpire: certification.doesNotExpire,
  address: certification.address,
});

export const getContactEducationInfoDefaultValues = (
  educations: ApiContactEducation[] = [],
  certifications: ApiContactCertification[] = [],
): ContactEducationInfo => ({
  educations: educations.map(toContactEducationRow),
  certifications: certifications.map(toContactCertificationRow),
});
