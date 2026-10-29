import z from "zod";

import { SLUG_REGEX } from "@/lib/constants";
import { blogTagSchema } from "@/lib/schemas/blogs/tags-schema";
import { htmlSchema, idSchema, nameSchema } from "@/lib/schemas/common";
import { BlogStatus } from "@/lib/types/blog-management";

export const blogSchema = z.object({
  title: nameSchema({ name: "Title", regex: /.*/ }),
  slug: nameSchema({ name: "Slug", regex: SLUG_REGEX }),
  content: htmlSchema({ name: "Content", required: true }),
  excerpt: z.string().trim().min(1, "Excerpt is required."),
  featuredImage: z.instanceof(File).optional().nullable(),
  status: z.enum(BlogStatus),
  metaTitle: z.string().trim().min(1, "Meta Title is required."),
  metaDescription: z.string().trim().min(1, "Meta Description is required."),
  metaKeywords: z.string().trim().min(1, "Meta Keywords is required."),
  tags: z.array(blogTagSchema).min(1, "At least one tag is required."),
  jobCategoryId: idSchema({ name: "Job Category", required: true }),
  featuredMediaId: idSchema({ name: "Featured Media", required: false }),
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
  tags: [],
  jobCategoryId: "",
  featuredMediaId: null,
  status: BlogStatus.PUBLISHED,
};

export const blogMediaApiSchema = z.object({
  blogMediaId: idSchema({ name: "Blog Media", required: true }),
  media: z.object({
    mediaId: idSchema({ name: "Media", required: true }),
    fileUrl: z.string(),
  }),
});

export type BlogMedia = z.infer<typeof blogMediaApiSchema>;

// Admin blog detail: each tag comes wrapped in its blog-tag link.
export const blogTagRelationApiSchema = z.object({
  tagId: idSchema({ name: "Tag", required: true }),
  tag: blogTagSchema.nullable(),
});

export const blogJobCategoryApiSchema = z.object({
  jobCategoryId: idSchema({ name: "Job Category", required: true }),
  name: z.string(),
});

export type BlogJobCategory = z.infer<typeof blogJobCategoryApiSchema>;

export const blogApiSchema = blogSchema
  .omit({ featuredImage: true, featuredMediaId: true, tags: true })
  .extend({
    blogId: idSchema({ name: "Blog", required: true }),
    featuredImage: z.string().nullish(),
    jobCategoryId: idSchema({ name: "Job Category", required: false }),
    blogTags: z
      .array(blogTagRelationApiSchema)
      .default([])
      .transform((blogTags) => blogTags.flatMap(({ tag }) => tag ?? [])),
    jobCategory: blogJobCategoryApiSchema.nullish(),
    blogMedia: z.array(blogMediaApiSchema).default([]),

    publishedAt: z.coerce.date().nullish(),
    likeCount: z.number().optional(),
    commentCount: z.number().optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().nullish(),
  });

export const blogApiDataSchema = z.array(blogApiSchema);

export type ApiBlog = z.infer<typeof blogApiSchema>;
export type Blog = ApiBlog;
