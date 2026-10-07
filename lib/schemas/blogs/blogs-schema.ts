import z from "zod";

import { SLUG_REGEX } from "@/lib/constants";
import { htmlSchema, idSchema, nameSchema } from "@/lib/schemas/common";
import { BlogStatus } from "@/lib/types/blog-management";

export const blogSchema = z.object({
  title: nameSchema({ name: "Title", regex: /.*/ }),
  slug: nameSchema({ name: "Slug", regex: SLUG_REGEX }),
  content: htmlSchema({ name: "Content", required: true }),
  excerpt: z.string().trim().min(1, "Excerpt is required."),
  featuredImage: z.instanceof(File).optional().nullable(),
  status: z.enum([BlogStatus.DRAFT, BlogStatus.PUBLISHED, BlogStatus.ARCHIVED]),
  metaTitle: z.string().trim().min(1, "Meta Title is required."),
  metaDescription: z.string().trim().min(1, "Meta Description is required."),
  metaKeywords: z.string().trim().min(1, "Meta Keywords is required."),
});

export type BlogFormValues = z.infer<typeof blogSchema>;

export const blogsDefaultValues: BlogFormValues = {
  title: "",
  slug: "",
  content: "",
  excerpt: "",
  featuredImage: undefined,
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  status: BlogStatus.PUBLISHED,
};

export const blogApiSchema = blogSchema.omit({ featuredImage: true }).extend({
  blogId: idSchema({ name: "Blog", required: true }),
  featuredImage: z.string().nullish(),

  publishedAt: z.coerce.date().nullish(),
  likeCount: z.number().optional(),
  commentCount: z.number().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().nullish(),
});

export const blogApiDataSchema = z.array(blogApiSchema);

export type ApiBlog = z.infer<typeof blogApiSchema>;
export type Blog = ApiBlog;
