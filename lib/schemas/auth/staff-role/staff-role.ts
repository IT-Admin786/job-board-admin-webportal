import z from "zod";

import { descriptionSchema, nameSchema } from "@/lib/schemas/common";

export const staffRoleSchema = z.object({
  name: nameSchema(),
  description: descriptionSchema(),
  deactivated: z.boolean().optional(),
  priority: z.coerce
    .number({ message: "Priority must be a number" })
    .optional(),
});

export type StaffRole = z.input<typeof staffRoleSchema>;

export const staffRoleDefaultValues: StaffRole = {
  name: "",
  description: "",
  deactivated: true,
  priority: 10,
};

export const staffRoleApiSchema = staffRoleSchema
  .extend({
    staffRoleId: z.uuid(),
    deactivatedAt: z.coerce.date().nullable(),
    priority: z.number(),
  })
  .omit({ deactivated: true });

export const staffRoleApiDataSchema = z.array(staffRoleApiSchema);

export type ApiStaffRole = z.infer<typeof staffRoleApiSchema>;
