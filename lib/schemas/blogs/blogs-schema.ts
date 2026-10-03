import z from "zod";

import { SLUG_REGEX } from "@/lib/constants";
import { htmlSchema, idSchema, nameSchema } from "@/lib/schemas/common";

export const blogSchema = z.object({
  title: nameSchema({ name: "title", required: true }),
  slug: nameSchema({ name: "Slug", regex: SLUG_REGEX }),
  content: htmlSchema({ name: "Content", required: true }),
  excerpt: z.string().trim().min(1, "Excerpt is required."),
  featured_image: z.instanceof(File).optional().nullable(),
  meta_title: z.string().trim().min(1, "Meta Title is required."),
  meta_description: z.string().trim().min(1, "Meta Description is required."),
  meta_keywords: z.string().trim().min(1, "Meta Keywords is required."),
});

export const blogsDefaultValues = {
  title: "",
  slug: "",
  content: "",
  excerpt: "",
  featured_image: undefined,
  meta_title: "",
  meta_description: "",
  meta_keywords: "",
};
export type BlogFormValues = z.infer<typeof blogSchema>;

export const blogApiSchema = blogSchema.extend({
  blogId: idSchema({ name: "Blog", required: true }),
});

export type Blog = z.infer<typeof blogApiSchema>;
