"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ClipboardCheck, CornerLeftUp, Eye, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonPagination,
  CommonTable,
  ConfirmModal,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { Badge } from "@/components/ui/badge";

import {
  approveBlogComment,
  deleteBlogComment,
  rejectBlogComment,
} from "@/lib/api/blog-management/blog-comments";
import {
  BLOG_COMMENT_STATUS_BADGE_VARIANTS,
  BLOG_COMMENT_STATUS_OPTIONS,
  BlogCommentStatus,
} from "@/lib/constants/blogs";
import { DateFormat } from "@/lib/constants/common";
import { ApiBlogComment, BlogComment } from "@/lib/schemas/blogs";
import { ActionOption } from "@/lib/types";
import { getApiMessage, safeDateFormat } from "@/lib/utils";
import {
  getBlogCommentDetailPath,
  getBlogCommentType,
} from "@/lib/utils/blog-management";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getBlogCommentColumns(
  onViewReplies: (blogComment: BlogComment) => void,
  onViewParent: (blogComment: BlogComment) => void,
  onReview: (blogComment: BlogComment) => void,
  onDelete: (blogComment: BlogComment) => void,
): ColumnDef<BlogComment>[] {
  return [
    {
      accessorKey: "comment",
      header: "Comment",
      cell: ({ row }) => (
        <div className="max-w-md truncate" title={row.original.comment}>
          {row.original.comment}
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }) => row.original.phone ?? "-",
    },
    {
      id: "type",
      header: "Type",
      cell: ({ row }) => (
        <Badge variant="outline">{getBlogCommentType(row.original)}</Badge>
      ),
    },
    {
      accessorKey: "likeCount",
      header: "Likes",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Badge
          variant={BLOG_COMMENT_STATUS_BADGE_VARIANTS[row.original.status]}
          className="capitalize"
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }) =>
        safeDateFormat(row.original.createdAt, DateFormat.DATE_TIME),
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const blogComment = row.original;
        const actions: ActionOption[] = [
          {
            label: "View Replies",
            icon: Eye,
            onClick: () => onViewReplies(blogComment),
          },
          ...(blogComment.parentCommentId
            ? [
                {
                  label: "View Parent",
                  icon: CornerLeftUp,
                  onClick: () => onViewParent(blogComment),
                },
              ]
            : []),
          ...(blogComment.status === BlogCommentStatus.PENDING
            ? [
                {
                  label: "Review",
                  icon: ClipboardCheck,
                  onClick: () => onReview(blogComment),
                },
              ]
            : []),
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(blogComment),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

function flattenReplies(blogComments: ApiBlogComment[]): BlogComment[] {
  return blogComments.flatMap(({ replies, ...blogComment }) => [
    blogComment,
    ...replies,
  ]);
}

interface BlogCommentListProps {
  response: ApiPaginationResponse<ApiBlogComment[]>;
}

export function BlogCommentList({ response }: BlogCommentListProps) {
  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const [selectedBlogComment, setSelectedBlogComment] = useState<BlogComment>();
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClose = () => {
    setIsReviewModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedBlogComment(undefined);
  };

  const onViewReplies = (blogComment: BlogComment) => {
    router.push(
      getBlogCommentDetailPath(blogComment.blogId, blogComment.blogCommentId),
    );
  };

  const onViewParent = ({ blogId, parentCommentId }: BlogComment) => {
    if (!parentCommentId) return;

    router.push(getBlogCommentDetailPath(blogId, parentCommentId));
  };

  const onReview = (blogComment: BlogComment) => {
    setSelectedBlogComment(blogComment);
    setIsReviewModalOpen(true);
  };

  const onDelete = (blogComment: BlogComment) => {
    setSelectedBlogComment(blogComment);
    setIsDeleteModalOpen(true);
  };

  const onReviewConfirm = async (status: BlogCommentStatus) => {
    if (!selectedBlogComment) return;

    setIsLoading(true);
    const response =
      status === BlogCommentStatus.APPROVED
        ? await approveBlogComment(selectedBlogComment)
        : await rejectBlogComment(selectedBlogComment);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsLoading(false);
  };

  const onDeleteConfirm = async () => {
    if (!selectedBlogComment) return;

    setIsLoading(true);
    const response = await deleteBlogComment(selectedBlogComment);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsLoading(false);
  };

  const columns = getBlogCommentColumns(
    onViewReplies,
    onViewParent,
    onReview,
    onDelete,
  );
  const blogComments = useMemo(
    () => flattenReplies(response.data || []),
    [response.data],
  );
  const table = useTable<BlogComment>(blogComments, columns);

  return (
    <div className="space-y-4">
      <TableHeader
        title="Blog Comments"
        subtitle="Review and moderate comments on this blog"
        searchPlaceholder="Search by comment or email"
        onSearch={(query) => setParams({ search: query, page: "1" })}
      >
        <StatusFilter options={BLOG_COMMENT_STATUS_OPTIONS} />
      </TableHeader>

      <CommonTable<BlogComment> table={table} errorMessage={errorMessage} />

      <CommonPagination total={response.total} page={page} limit={limit} />

      <ConfirmModal
        title="Review this comment"
        subtitle="Approve or reject this comment."
        confirmLabel="Approve"
        cancelLabel="Reject"
        isOpen={isReviewModalOpen}
        onClose={handleClose}
        onConfirm={() => onReviewConfirm(BlogCommentStatus.APPROVED)}
        onCancel={() => onReviewConfirm(BlogCommentStatus.REJECTED)}
        isLoading={isLoading}
      >
        <div className="max-h-60 overflow-y-auto text-sm flex flex-col gap-1 border border-border p-2 rounded-lg">
          <span className="font-semibold">Comment </span>
          <p>{selectedBlogComment?.comment}</p>
        </div>
      </ConfirmModal>

      <ConfirmModal
        title="Delete this comment?"
        subtitle={
          selectedBlogComment?.parentCommentId
            ? "Are you sure you want to delete this reply? This cannot be undone."
            : "Are you sure you want to delete this comment and all its replies? This cannot be undone."
        }
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isLoading}
      />
    </div>
  );
}
