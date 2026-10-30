import z from "zod";

import { SLUG_REGEX } from "@/lib/constants";
import { blogTagSchema } from "@/lib/schemas/blogs/tags-schema";
import {
  dateSchema,
  descriptionSchema,
  htmlSchema,
  idSchema,
  nameSchema,
  urlSchema,
} from "@/lib/schemas/common";
import { BlogStatus } from "@/lib/types/blog-management";

export const blogSchema = z.object({
  title: nameSchema({ name: "Title", regex: /.*/ }),
  slug: nameSchema({ name: "Slug", regex: SLUG_REGEX }),
  content: htmlSchema({ name: "Content", required: true }),
  excerpt: descriptionSchema({ name: "Excerpt", required: true }),
  featuredImage: z.instanceof(File).optional().nullable(),
  status: z.enum(BlogStatus),
  metaTitle: nameSchema({ name: "Meta Title", regex: /.*/ }),
  metaDescription: descriptionSchema({
    name: "Meta Description",
    required: true,
  }),
  metaKeywords: nameSchema({ name: "Meta Keywords", regex: /.*/ }),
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
    fileUrl: urlSchema({ name: "File URL", required: true }),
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
  name: nameSchema({ name: "Name", regex: /.*/ }),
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

    publishedAt: dateSchema({ name: "Published Date", required: false }),
    likeCount: z.number().optional(),
    commentCount: z.number().optional(),
    createdAt: dateSchema({ name: "Created Date", required: false }),
    updatedAt: dateSchema({ name: "Updated Date", required: false }),
  });

export const blogApiDataSchema = z.array(blogApiSchema);

export type ApiBlog = z.infer<typeof blogApiSchema>;
export type Blog = ApiBlog;
