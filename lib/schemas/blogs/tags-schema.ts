import z from "zod";

import { idSchema, nameSchema } from "@/lib/schemas/common";
import { StatusEnum } from "@/lib/types/common";

export const tagSchema = z.object({
  name: nameSchema({ name: "Name", regex: /.*/ }),
});

export type TagFormValues = z.infer<typeof tagSchema>;

export const tagDefaultValues: TagFormValues = {
  name: "",
};

export const tagApiSchema = tagSchema.extend({
  tagId: idSchema({ name: "Tag", required: true }),
  status: z.enum([StatusEnum.ACTIVE, StatusEnum.INACTIVE]),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullish(),
});

export const tagApiDataSchema = z.array(tagApiSchema);

export const blogTagSchema = tagApiSchema.pick({ tagId: true, name: true });

export type Tag = z.infer<typeof tagApiSchema>;
export type BlogTag = z.infer<typeof blogTagSchema>;
