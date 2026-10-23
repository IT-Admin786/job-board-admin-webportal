import z from "zod";

import { ALLOWED_NAME_REGEX, ZIP_CODE_REGEX } from "@/lib/constants";
import {
  dateStringSchema,
  descriptionSchema,
  emailSchema,
  idSchema,
  mobileNumberSchema,
  nameSchema,
} from "@/lib/schemas/common";

export const contactEmploymentHistorySchema = z.object({
  contactId: idSchema({ required: true }),
  schoolId: idSchema({ name: "School", required: false }),
  schoolName: nameSchema({
    name: "School name",
    required: true,
    regex: ALLOWED_NAME_REGEX,
  }),
  title: nameSchema({
    name: "Title",
    required: true,
    regex: ALLOWED_NAME_REGEX,
  }),
  fromDate: dateStringSchema({ name: "From date" }),
  toDate: dateStringSchema({ name: "To date", required: false }),
  currentlyWorking: z.boolean().nullish(),
  canContactEmployer: z.boolean(),
  employerName: nameSchema({
    name: "Employer name",
    required: false,
    regex: ALLOWED_NAME_REGEX,
  }),
  employerEmail: emailSchema.nullish(),
  employerMobile: mobileNumberSchema({
    name: "Employer mobile",
    required: false,
  }),
  employerAddressLine1: descriptionSchema({ name: "Address line 1" }),
  employerAddressLine2: descriptionSchema({ name: "Address line 2" }),
  employerCity: nameSchema({
    name: "City",
    required: false,
    regex: ALLOWED_NAME_REGEX,
  }),
  employerState: nameSchema({
    name: "State",
    required: false,
    regex: ALLOWED_NAME_REGEX,
  }),
  employerZipcode: nameSchema({
    name: "Zip code",
    required: false,
    regex: ZIP_CODE_REGEX,
  }),
  supervisorName: nameSchema({ name: "Supervisor name", required: false }),
  supervisorEmail: emailSchema.nullish(),
  supervisorMobile: mobileNumberSchema({
    name: "Supervisor mobile",
    required: false,
  }),
  reasonForLeaving: descriptionSchema({ name: "Reason for leaving" }),
  description: descriptionSchema({ name: "Description" }),
});

export type ContactEmploymentHistory = z.input<
  typeof contactEmploymentHistorySchema
>;

export const contactEmploymentHistoryDefaultValues: ContactEmploymentHistory = {
  contactId: "",
  schoolId: null,
  schoolName: "",
  title: "",
  fromDate: "",
  toDate: null,
  currentlyWorking: false,
  canContactEmployer: true,
  employerName: null,
  employerEmail: null,
  employerMobile: null,
  employerAddressLine1: null,
  employerAddressLine2: null,
  employerCity: null,
  employerState: null,
  employerZipcode: null,
  supervisorName: null,
  supervisorEmail: null,
  supervisorMobile: null,
  reasonForLeaving: null,
  description: null,
};

export const contactEmploymentHistoryApiSchema =
  contactEmploymentHistorySchema.extend({
    contactEmploymentHistoryId: idSchema({
      name: "Contact employment history id",
      required: true,
    }),
  });

export const contactEmploymentHistoryApiDataSchema = z.array(
  contactEmploymentHistoryApiSchema,
);

export type ApiContactEmploymentHistory = z.infer<
  typeof contactEmploymentHistoryApiSchema
>;
