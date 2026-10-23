import z from "zod";

import { ALLOWED_NAME_REGEX, GPA_REGEX } from "@/lib/constants";
import {
  dateStringSchema,
  descriptionSchema,
  idSchema,
  nameSchema,
} from "@/lib/schemas/common";
import { EducationLevel } from "@/lib/types";

export const contactEducationSchema = z.object({
  contactId: idSchema({ required: true }),
  educationLevel: z.enum(EducationLevel, "Education Level is required."),
  nameOfSchool: nameSchema({
    name: "Name of school",
    required: true,
    regex: ALLOWED_NAME_REGEX,
  }),
  typeOfSchoolId: idSchema({ name: "School type", required: false }),
  typeOfSchool: z.string().nullish(),
  degree: nameSchema({
    name: "Degree",
    required: false,
    regex: ALLOWED_NAME_REGEX,
  }),
  gpa: nameSchema({ name: "GPA", required: false, regex: GPA_REGEX }),
  address: descriptionSchema({ name: "Address" }),
  state: nameSchema({
    name: "State",
    required: false,
    regex: ALLOWED_NAME_REGEX,
  }),
  graduationDate: dateStringSchema({
    name: "Graduation date",
    required: false,
  }),
  isCurrentlyPersuing: z.boolean().nullish(),
});

export type ContactEducation = z.input<typeof contactEducationSchema>;

export const contactEducationDefaultValues: ContactEducation = {
  contactId: "",
  educationLevel: undefined as unknown as EducationLevel,
  nameOfSchool: "",
  typeOfSchoolId: null,
  typeOfSchool: null,
  degree: null,
  gpa: null,
  address: null,
  state: null,
  graduationDate: null,
  isCurrentlyPersuing: false,
};

export const contactEducationApiSchema = contactEducationSchema.extend({
  contactEducationId: idSchema({
    name: "Contact education id",
    required: true,
  }),
});

export const contactEducationApiDataSchema = z.array(contactEducationApiSchema);

export type ApiContactEducation = z.infer<typeof contactEducationApiSchema>;
