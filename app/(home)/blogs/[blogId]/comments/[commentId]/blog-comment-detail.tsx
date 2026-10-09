"use client";

import { ArrowLeft, Eye } from "lucide-react";
import { Route } from "next";
import { useRouter } from "next/navigation";

import { DetailField, PageHeading } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { BLOG_COMMENT_STATUS_BADGE_VARIANTS } from "@/lib/constants/blogs";
import { DateFormat, PATHS } from "@/lib/constants/common";
import { ApiBlogComment, BlogComment } from "@/lib/schemas/blogs";
import { safeDateFormat } from "@/lib/utils";
import {
  getBlogCommentDetailPath,
  getBlogCommentType,
} from "@/lib/utils/blog-management";

interface BlogCommentStatusBadgeProps {
  blogComment: BlogComment;
}

function BlogCommentStatusBadge({ blogComment }: BlogCommentStatusBadgeProps) {
  return (
    <Badge
      variant={BLOG_COMMENT_STATUS_BADGE_VARIANTS[blogComment.status]}
      className="capitalize"
    >
      {blogComment.status}
    </Badge>
  );
}

interface BlogCommentDetailProps {
  blogComment: ApiBlogComment;
}

export function BlogCommentDetail({ blogComment }: BlogCommentDetailProps) {
  const router = useRouter();
  const { blogId, parentCommentId, replies } = blogComment;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end gap-4">
        <div>
          <Button
            variant="ghost"
            onClick={() =>
              router.push(
                PATHS.BLOG_MANAGEMENT.BLOG_COMMENTS.replace(
                  ":id",
                  blogId,
                ) as Route,
              )
            }
          >
            <ArrowLeft className="size-4" />
            Back to Comments
          </Button>
          <div className="flex items-center gap-2">
            <PageHeading>{getBlogCommentType(blogComment)}</PageHeading>
            <BlogCommentStatusBadge blogComment={blogComment} />
          </div>
        </div>

        {parentCommentId && (
          <Button
            variant="outline"
            onClick={() =>
              router.push(getBlogCommentDetailPath(blogId, parentCommentId))
            }
          >
            <Eye className="size-4" />
            View Parent Comment
          </Button>
        )}
      </div>

      <Card>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <DetailField
            label="Comment"
            value={blogComment.comment}
            className="md:col-span-2"
          />
          <DetailField label="Email" value={blogComment.email} />
          <DetailField label="Phone" value={blogComment.phone ?? "-"} />
          <DetailField label="Likes" value={String(blogComment.likeCount)} />
          <DetailField
            label="Created At"
            value={safeDateFormat(blogComment.createdAt, DateFormat.DATE_TIME)}
          />
        </CardContent>
      </Card>

      {!parentCommentId && (
        <Card>
          <CardHeader>
            <CardTitle>Replies ({replies.length})</CardTitle>
          </CardHeader>
          <CardContent className="divide-y">
            {replies.length ? (
              replies.map((reply) => (
                <div
                  key={reply.blogCommentId}
                  className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div className="space-y-1">
                    <p>{reply.comment}</p>
                    <p className="text-sm text-muted-foreground">
                      {reply.email} -{" "}
                      {safeDateFormat(reply.createdAt, DateFormat.DATE_TIME)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <BlogCommentStatusBadge blogComment={reply} />
                    <Button
                      variant="secondary"
                      size="xs"
                      aria-label="View reply"
                      onClick={() =>
                        router.push(
                          getBlogCommentDetailPath(blogId, reply.blogCommentId),
                        )
                      }
                    >
                      view replies
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No replies yet</p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
