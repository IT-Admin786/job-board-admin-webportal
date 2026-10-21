import z from "zod";

import { emailsApiDataSchema } from "@/lib/schemas/auth/emails";
import { mobilesApiDataSchema } from "@/lib/schemas/auth/mobile-numbers";
import { roleApiSchema } from "@/lib/schemas/auth/role";
import {
  descriptionSchema,
  idSchema,
  nameSchema,
  passwordSchema,
  urlSchema,
} from "@/lib/schemas/common";
import { Gender } from "@/lib/types";

export const contactSchema = z.object({
  schoolId: idSchema({ required: false }),
  // unverifiedSchoolName: z.string().optional(),
  roleId: idSchema({ name: "Role", required: true }),
  firstName: nameSchema({ name: "First Name", required: true }),
  lastName: nameSchema({ name: "Last Name" }),
  gender: z.enum(Gender).optional().nullable(),
  dob: z.string().optional().nullable(),
  profileUrl: urlSchema({ name: "Profile Pic URL", required: false }),
  bio: descriptionSchema({ name: "Bio", required: false }),
  linkedinUrl: urlSchema({ name: "Linkedin URL", required: false }),
});

export type Contact = z.input<typeof contactSchema>;

export const contactDefaultValues: Contact = {
  schoolId: "",
  roleId: "",
  firstName: "",
  lastName: "",
  gender: null,
  dob: null,
  profileUrl: "",
  bio: "",
  linkedinUrl: "",
};

export const createContactSchema = contactSchema.extend({
  password: passwordSchema,
  deactivated: z.boolean().optional().nullable(),
});

export type CreateContact = z.input<typeof createContactSchema>;

export const contactApiSchema = contactSchema.extend({
  contactId: z.uuid(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().nullable().optional(),
  failedLoginAttempts: z.number().nullable().optional(),
  lastLoggedAt: z.coerce.date().nullable().optional(),
  role: roleApiSchema.optional(),
  emails: emailsApiDataSchema,
  mobiles: mobilesApiDataSchema,
  deactivatedAt: z.coerce.date().nullable(),
});

export const contactApiDataSchema = z.array(contactApiSchema);

export type ApiContact = z.infer<typeof contactApiSchema>;
