import z from "zod";

import { BlogCommentStatus } from "@/lib/constants/blogs";
import { idSchema } from "@/lib/schemas/common";

export const blogCommentReplyApiSchema = z.object({
  blogCommentId: idSchema({ name: "Blog Comment", required: true }),
  blogId: idSchema({ name: "Blog", required: true }),
  parentCommentId: idSchema({ name: "Parent Comment", required: false }),
  email: z.string(),
  phone: z.string().nullable(),
  comment: z.string(),
  likeCount: z.number(),
  status: z.enum(BlogCommentStatus),
  createdAt: z.coerce.date(),
});

export const blogCommentApiSchema = blogCommentReplyApiSchema.extend({
  replies: z.array(blogCommentReplyApiSchema).default([]),
});

export type ApiBlogComment = z.infer<typeof blogCommentApiSchema>;
export type BlogComment = z.infer<typeof blogCommentReplyApiSchema>;
