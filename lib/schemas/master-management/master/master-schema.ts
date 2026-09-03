import z from "zod";

import { descriptionSchema, nameSchema } from "@/lib/schemas/common";

export const masterSchema = z.object({
  name: nameSchema({ name: "name" }),
  description: descriptionSchema({ required: true, name: "description" }),
});

export type MasterFormValues = z.infer<typeof masterSchema>;

export const masterDefaultValue: MasterFormValues = {
  name: "",
  description: "",
};

export const masterApiSchema = masterSchema.extend({
  masterId: z.string(),
  deactivatedAt: z.coerce.date().nullable(),
});

export const masterApiDataSchema = z.array(masterApiSchema);

export type ApiMaster = z.infer<typeof masterApiSchema>;
export type MasterData = ApiMaster[];
