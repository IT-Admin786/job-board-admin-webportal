import { Route } from "next";

import { PATHS } from "@/lib/constants";
import { BlogComment } from "@/lib/schemas/blogs";

export function getBlogCommentDetailPath(
  blogId: string,
  blogCommentId: string,
) {
  return PATHS.BLOG_MANAGEMENT.BLOG_COMMENT_DETAIL.replace(
    ":id",
    blogId,
  ).replace(":commentId", blogCommentId) as Route;
}

export function getBlogCommentType(blogComment: BlogComment) {
  return blogComment.parentCommentId ? "Reply" : "Comment";
}
