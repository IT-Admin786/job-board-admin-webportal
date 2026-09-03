import z from "zod";

import {
  emailSchema,
  idSchema,
  mobileNumberSchema,
  nameSchema,
  passwordSchema,
} from "@/lib/schemas/common";

export const staffSchema = z.object({
  staffId: idSchema({ name: "Staff ID" }),
  firstName: nameSchema({ name: "First Name" }),
  lastName: nameSchema({ name: "Last Name", required: false }),
  email: emailSchema,
  mobile: mobileNumberSchema({ required: false, name: "Mobile" }),
  password: passwordSchema,
  deactivated: z.boolean().nullish(),
});

export type Staff = z.input<typeof staffSchema>;

export const staffApiSchema = staffSchema
  .extend({
    staffId: z.uuid(),
    deactivatedAt: z.coerce.date().nullish(),
    createdAt: z.coerce.date().nullish(),
    updatedAt: z.coerce.date().nullish(),
  })
  .omit({ password: true, deactivatedAt: true });

export const staffApiDataSchema = z.array(staffApiSchema);

export type ApiStaff = z.output<typeof staffApiSchema>;
