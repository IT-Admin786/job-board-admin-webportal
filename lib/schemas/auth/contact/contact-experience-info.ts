import z from "zod";

import {
  ApiContactEmploymentHistory,
  contactEmploymentHistoryDefaultValues,
  contactEmploymentHistorySchema,
} from "@/lib/schemas/auth/contact-employment-history";
import {
  ApiContactReference,
  contactReferenceDefaultValues,
  contactReferenceSchema,
} from "@/lib/schemas/auth/contact-reference";
import { idSchema, uniqueValues } from "@/lib/schemas/common";
import { AllFields } from "@/lib/types";
import { isDateBefore } from "@/lib/utils";

export const contactEmploymentHistoryRowSchema =
  contactEmploymentHistorySchema.extend({
    contactEmploymentHistoryId: idSchema({ required: false }),
  });

export type ContactEmploymentHistoryRow = z.input<
  typeof contactEmploymentHistoryRowSchema
>;

export const contactReferenceRowSchema = contactReferenceSchema.extend({
  contactReferenceId: idSchema({ required: false }),
});

export type ContactReferenceRow = z.input<typeof contactReferenceRowSchema>;

export const contactExperienceInfoSchema = z.object({
  employmentHistories: z.array(
    contactEmploymentHistoryRowSchema.superRefine((employment, ctx) => {
      if (
        !employment.currentlyWorking &&
        isDateBefore(employment.toDate, employment.fromDate)
      ) {
        ctx.addIssue({
          code: "custom",
          message: "To date must be after the from date.",
          path: ["toDate"],
        });
      }
    }),
  ),
  references: z
    .array(
      contactReferenceRowSchema.superRefine((reference, ctx) => {
        if (isDateBefore(reference.toDate, reference.fromDate)) {
          ctx.addIssue({
            code: "custom",
            message: "To date must be after the from date.",
            path: ["toDate"],
          });
        }
      }),
    )
    .superRefine(
      uniqueValues<ContactReferenceRow>(
        (reference) => reference.email,
        "email",
        "This email is already used by another reference",
      ),
    )
    .superRefine(
      uniqueValues<ContactReferenceRow>(
        (reference) => reference.mobile,
        "mobile",
        "This mobile is already used by another reference",
      ),
    ),
});

export type ContactExperienceInfo = z.input<typeof contactExperienceInfoSchema>;

export const getContactEmploymentHistoryRowDefaultValues = (
  contactId: string,
): ContactEmploymentHistoryRow => ({
  ...contactEmploymentHistoryDefaultValues,
  contactId,
});

export const getContactReferenceRowDefaultValues = (
  contactId: string,
): ContactReferenceRow => ({
  ...contactReferenceDefaultValues,
  contactId,
});

export const toContactEmploymentHistoryRow = (
  employment: ApiContactEmploymentHistory,
): AllFields<ContactEmploymentHistoryRow> => ({
  contactEmploymentHistoryId: employment.contactEmploymentHistoryId,
  contactId: employment.contactId,
  schoolId: employment.schoolId,
  schoolName: employment.schoolName,
  title: employment.title,
  fromDate: employment.fromDate,
  toDate: employment.toDate,
  currentlyWorking: employment.currentlyWorking,
  canContactEmployer: employment.canContactEmployer,
  employerName: employment.employerName,
  employerEmail: employment.employerEmail,
  employerMobile: employment.employerMobile,
  employerAddressLine1: employment.employerAddressLine1,
  employerAddressLine2: employment.employerAddressLine2,
  employerCity: employment.employerCity,
  employerState: employment.employerState,
  employerZipcode: employment.employerZipcode,
  supervisorName: employment.supervisorName,
  supervisorEmail: employment.supervisorEmail,
  supervisorMobile: employment.supervisorMobile,
  reasonForLeaving: employment.reasonForLeaving,
  description: employment.description,
});

export const toContactReferenceRow = (
  reference: ApiContactReference,
): AllFields<ContactReferenceRow> => ({
  contactReferenceId: reference.contactReferenceId,
  contactId: reference.contactId,
  firstName: reference.firstName,
  lastName: reference.lastName,
  title: reference.title,
  relationship: reference.relationship,
  email: reference.email,
  mobile: reference.mobile,
  fromDate: reference.fromDate,
  toDate: reference.toDate,
  referenceLetter: reference.referenceLetter,
  label: reference.label,
  addressLine1: reference.addressLine1,
  addressLine2: reference.addressLine2,
  city: reference.city,
  state: reference.state,
  stateCode: reference.stateCode,
  country: reference.country,
  countryCode: reference.countryCode,
  zipCode: reference.zipCode,
  longitude: reference.location?.coordinates[0] ?? null,
  latitude: reference.location?.coordinates[1] ?? null,
});

export const getContactExperienceInfoDefaultValues = (
  employmentHistories: ApiContactEmploymentHistory[] = [],
  references: ApiContactReference[] = [],
): ContactExperienceInfo => ({
  employmentHistories: employmentHistories.map(toContactEmploymentHistoryRow),
  references: references.map(toContactReferenceRow),
});
