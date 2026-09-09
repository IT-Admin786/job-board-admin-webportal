import z from "zod";

import { staffRoleApiSchema } from "@/lib/schemas/auth/staff-role";
import {
  emailSchema,
  idSchema,
  nameSchema,
  passwordSchema,
  urlSchema,
} from "@/lib/schemas/common";

export const staffSchema = z.object({
  firstName: nameSchema({ name: "First Name" }),
  lastName: nameSchema({ name: "Last Name", required: false }),
  email: emailSchema,
  profileUrl: urlSchema({ name: "Profile URL" }),
  staffRoleId: idSchema({ name: "Staff Role", required: false }),
  password: passwordSchema.optional(),
  deactivated: z.boolean().nullish(),
});

export type Staff = z.input<typeof staffSchema>;

export const staffDefaultValues: Staff = {
  firstName: "",
  lastName: "",
  email: "",
  profileUrl: "",
  staffRoleId: undefined,
  password: "",
  deactivated: true,
};

export const createStaffSchema = staffSchema.extend({
  password: passwordSchema,
});

export type CreateStaff = z.input<typeof createStaffSchema>;

export const staffApiSchema = staffSchema
  .extend({
    staffId: idSchema({ name: "Staff ID" }),
    deactivatedAt: z.coerce.date().nullish(),
    createdAt: z.coerce.date().nullish(),
    updatedAt: z.coerce.date().nullish(),
    staffRole: staffRoleApiSchema.nullish(),
  })
  .omit({ password: true, deactivated: true });

export const staffApiDataSchema = z.array(staffApiSchema);

export type ApiStaff = z.output<typeof staffApiSchema>;
