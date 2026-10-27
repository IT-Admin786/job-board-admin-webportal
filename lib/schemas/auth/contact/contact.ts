import z from "zod";

import {
  IMAGE_MAX_SIZE,
  MEDIA_IMAGE_MIME_TYPES,
} from "@/lib/constants/master-management";
import { emailsApiDataSchema } from "@/lib/schemas/auth/emails";
import { mobilesApiDataSchema } from "@/lib/schemas/auth/mobile-numbers";
import { roleApiSchema } from "@/lib/schemas/auth/role";
import {
  descriptionSchema,
  idSchema,
  nameSchema,
  // passwordSchema,
  urlSchema,
} from "@/lib/schemas/common";
import { schoolApiSchema } from "@/lib/schemas/district-and-school/school";
import { AllFields, Gender } from "@/lib/types";
import { formatFileSize } from "@/lib/utils";

export const contactSchema = z.object({
  contactId: idSchema({ required: true }),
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

export const createUpdateContactSchema = contactSchema
  .omit({ contactId: true })
  .extend({
    // password: passwordSchema,
    // confirmPassword: passwordSchema,
    deactivated: z.boolean().default(false),
    profileFile: z
      .file()
      .mime(
        MEDIA_IMAGE_MIME_TYPES,
        "Profile picture must be a JPEG, PNG, WEBP or GIF image.",
      )
      .max(
        IMAGE_MAX_SIZE,
        `Profile picture must be ${formatFileSize(IMAGE_MAX_SIZE)} or smaller.`,
      )
      .nullish(),
  });

export const createUpdateContactDefaultValues: AllFields<CreateUpdateContact> =
  {
    schoolId: undefined,
    roleId: "",
    firstName: "",
    lastName: "",
    gender: null,
    dob: null,
    profileUrl: "",
    bio: "",
    linkedinUrl: "",
    // password: "",
    // confirmPassword: "",
    deactivated: false,
    profileFile: null,
  };

export type CreateUpdateContact = z.input<typeof createUpdateContactSchema>;

export const contactApiSchema = contactSchema.extend({
  contactId: z.uuid(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  deletedAt: z.coerce.date().nullable().optional(),
  failedLoginAttempts: z.number().nullable().optional(),
  lastLoggedAt: z.coerce.date().nullable().optional(),
  role: roleApiSchema.optional(),
  school: schoolApiSchema.nullish(),
  emails: emailsApiDataSchema,
  mobiles: mobilesApiDataSchema,
  deactivatedAt: z.coerce.date().nullable(),
});

export const contactApiDataSchema = z.array(contactApiSchema);

export type ApiContact = z.infer<typeof contactApiSchema>;

export const getCreateUpdateContactDefaultValues = (
  contact?: ApiContact,
): AllFields<CreateUpdateContact> => {
  if (!contact) return createUpdateContactDefaultValues;

  return {
    schoolId: contact.schoolId,
    roleId: contact.roleId,
    firstName: contact.firstName,
    lastName: contact.lastName,
    gender: contact.gender,
    dob: contact.dob,
    profileUrl: contact.profileUrl,
    bio: contact.bio,
    linkedinUrl: contact.linkedinUrl,
    deactivated: Boolean(contact.deactivatedAt),
    profileFile: null,
  };
};
