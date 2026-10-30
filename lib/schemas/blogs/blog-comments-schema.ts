import z from "zod";

import { BlogCommentStatus } from "@/lib/constants/blogs";
import {
  dateSchema,
  descriptionSchema,
  emailSchema,
  idSchema,
} from "@/lib/schemas/common";

export const blogCommentReplyApiSchema = z.object({
  blogCommentId: idSchema({ name: "Blog Comment", required: true }),
  blogId: idSchema({ name: "Blog", required: true }),
  parentCommentId: idSchema({ name: "Parent Comment", required: false }),
  email: emailSchema,
  phone: z.string().nullable(),
  comment: descriptionSchema({ name: "Comment", required: true }),
  likeCount: z.number(),
  status: z.enum(BlogCommentStatus),
  createdAt: dateSchema({ name: "Date" }),
});

export const blogCommentApiSchema = blogCommentReplyApiSchema.extend({
  replies: z.array(blogCommentReplyApiSchema).default([]),
});

export type ApiBlogComment = z.infer<typeof blogCommentApiSchema>;
export type BlogComment = z.infer<typeof blogCommentReplyApiSchema>;
