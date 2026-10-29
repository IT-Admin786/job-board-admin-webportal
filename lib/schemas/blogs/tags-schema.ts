import z from "zod";

import { dateSchema, idSchema, nameSchema } from "@/lib/schemas/common";

export const tagSchema = z.object({
  name: nameSchema({ name: "Name", regex: /.*/ }),
});

export type TagFormValues = z.infer<typeof tagSchema>;

export const tagDefaultValues: TagFormValues = {
  name: "",
};

export const tagApiSchema = tagSchema.extend({
  tagId: idSchema({ name: "Tag", required: true }),
  deactivatedAt: dateSchema({ name: "Date", required: false }),
  createdAt: dateSchema({ name: "Date", required: false }),
  updatedAt: dateSchema({ name: "Date", required: false }),
});

export const tagApiDataSchema = z.array(tagApiSchema);

export const blogTagSchema = tagApiSchema.pick({ tagId: true, name: true });

export type Tag = z.infer<typeof tagApiSchema>;
export type BlogTag = z.infer<typeof blogTagSchema>;
