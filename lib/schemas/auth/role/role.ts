import z from "zod";

import { descriptionSchema, nameSchema } from "@/lib/schemas/common";

export const roleSchema = z.object({
  name: nameSchema(),
  description: descriptionSchema(),
  deactivated: z.boolean().optional(),
  priority: z.coerce
    .number({ message: "Priority must be a number" })
    .optional(),
});

export type Role = z.input<typeof roleSchema>;

export const roleDefaultValues: Role = {
  name: "",
  description: "",
  deactivated: true,
  priority: 10,
};

export const roleApiSchema = roleSchema
  .extend({
    roleId: z.uuid(),
    deactivatedAt: z.coerce.date().nullable(),
    priority: z.number(),
  })
  .omit({ deactivated: true });

export const roleApiDataSchema = z.array(roleApiSchema);

export type ApiRole = z.infer<typeof roleApiSchema>;
