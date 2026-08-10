import z from "zod";

import {
  descriptionSchema,
  emailSchema,
  idSchema,
  mobileNumberSchema,
  nameSchema,
  passwordSchema,
  phoneCodeSchema,
  urlSchema,
} from "@/lib/schemas/common";

export const GENDER_OPTIONS = [
  { value: "MALE", label: "Male" },
  { value: "FEMALE", label: "Female" },
  { value: "PREFER_NOT_TO_SAY", label: "Prefer not to say" },
] as const;

const optionalEmailSchema = z.literal("").or(emailSchema).optional();
const optionalPhoneCodeSchema = (name: string) =>
  z.literal("").or(phoneCodeSchema({ name })).optional();
const optionalMobileNumberSchema = (name: string) =>
  z.literal("").or(mobileNumberSchema({ name })).optional();

export const contactSchema = z.object({
  avatar: z.string().optional(),
  firstName: nameSchema({ name: "First Name" }),
  lastName: nameSchema({ name: "Last Name" }),
  bio: descriptionSchema({ name: "Bio" }),
  websiteUrl: urlSchema({ name: "Website URL" }),
  profileUrl: urlSchema({ name: "Profile URL" }),
  email: emailSchema,
  alternateEmail: optionalEmailSchema,
  workEmail: optionalEmailSchema,
  alternateWorkEmail: optionalEmailSchema,
  mobileCountryCode: phoneCodeSchema({ name: "Mobile Country Code" }),
  mobile: mobileNumberSchema({ name: "Mobile Number" }),
  alternateMobileCountryCode: optionalPhoneCodeSchema(
    "Alternate Mobile Country Code",
  ),
  alternateMobile: optionalMobileNumberSchema("Alternate Mobile Number"),
  workMobileCountryCode: optionalPhoneCodeSchema("Work Mobile Country Code"),
  workMobile: optionalMobileNumberSchema("Work Mobile Number"),
  gender: z.enum(["MALE", "FEMALE", "PREFER_NOT_TO_SAY"]).optional(),
  dob: z.string().optional(),
  creditsBeyondDegree: z.coerce
    .number({ message: "Credits Beyond Degree must be a number" })
    .optional(),
  roleId: idSchema({ name: "Role" }),
  status: z.boolean().optional(),
  password: passwordSchema.optional(),
});

export type Contact = z.input<typeof contactSchema>;

export const contactDefaultValues: Contact = {
  avatar: "",
  firstName: "",
  lastName: "",
  bio: "",
  websiteUrl: "",
  profileUrl: "",
  email: "",
  alternateEmail: "",
  workEmail: "",
  alternateWorkEmail: "",
  mobileCountryCode: "",
  mobile: "",
  alternateMobileCountryCode: "",
  alternateMobile: "",
  workMobileCountryCode: "",
  workMobile: "",
  dob: "",
  roleId: "",
  status: true,
  password: "",
};

export const createContactSchema = contactSchema
  .extend({
    password: passwordSchema,
    deactivated: z.boolean().optional(),
  })
  .omit({ status: true });

export type CreateContact = z.input<typeof createContactSchema>;

export const contactApiSchema = contactSchema
  .extend({
    contactId: z.uuid(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
    deletedAt: z.coerce.date().nullable().optional(),
    bio: z
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    websiteUrl: z
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    profileUrl: z
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    emailVerifiedAt: z.coerce.date().nullable().optional(),
    alternateEmail: z
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    alternateEmailVerifiedAt: z.coerce.date().nullable().optional(),
    workEmail: z
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    workEmailVerifiedAt: z.coerce.date().nullable().optional(),
    alternateWorkEmail: z
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    alternateWorkEmailVerifiedAt: z.coerce.date().nullable().optional(),
    mobileVerifiedAt: z.coerce.date().nullable().optional(),
    alternateMobileCountryCode: z.coerce
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    alternateMobile: z.coerce
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    alternateMobileVerifiedAt: z.coerce.date().nullable().optional(),
    workMobileCountryCode: z.coerce
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    workMobile: z.coerce
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    workMobileVerifiedAt: z.coerce.date().nullable().optional(),
    gender: z
      .enum(["MALE", "FEMALE", "PREFER_NOT_TO_SAY"])
      .nullable()
      .optional()
      .transform((value) => value ?? undefined),
    dob: z
      .string()
      .nullable()
      .optional()
      .transform((value) => value ?? ""),
    creditsBeyondDegree: z.coerce
      .number()
      .nullable()
      .optional()
      .transform((value) => value ?? undefined),
    failedLoginAttempts: z.number().nullable().optional(),
    registeredAt: z.coerce.date().nullable().optional(),
    lastLoggedAt: z.coerce.date().nullable().optional(),
    role: z
      .object({
        roleId: z.uuid(),
        name: z.string(),
      })
      .optional(),
    deactivatedAt: z.coerce.date().nullable(),
  })
  .omit({ password: true });

export const contactApiDataSchema = z.array(contactApiSchema);

export type ApiContact = z.infer<typeof contactApiSchema>;
