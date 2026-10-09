"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Check, Eye, Trash, X } from "lucide-react";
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
  onChangeStatus: (blogComment: BlogComment, status: BlogCommentStatus) => void,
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
      accessorKey: "parentCommentId",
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
          ...(blogComment.status === BlogCommentStatus.APPROVED ||
          blogComment.status === BlogCommentStatus.REJECTED
            ? []
            : [
                {
                  label: "Approve",
                  icon: Check,
                  onClick: () =>
                    onChangeStatus(blogComment, BlogCommentStatus.APPROVED),
                },
                {
                  label: "Reject",
                  icon: X,
                  onClick: () =>
                    onChangeStatus(blogComment, BlogCommentStatus.REJECTED),
                },
              ]),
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
  const [nextStatus, setNextStatus] = useState<BlogCommentStatus>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClose = () => {
    setIsDeleteModalOpen(false);
    setNextStatus(undefined);
    setSelectedBlogComment(undefined);
  };

  const onViewReplies = (blogComment: BlogComment) => {
    router.push(
      getBlogCommentDetailPath(blogComment.blogId, blogComment.blogCommentId),
    );
  };

  const onChangeStatus = (
    blogComment: BlogComment,
    status: BlogCommentStatus,
  ) => {
    setSelectedBlogComment(blogComment);
    setNextStatus(status);
  };

  const onDelete = (blogComment: BlogComment) => {
    setSelectedBlogComment(blogComment);
    setIsDeleteModalOpen(true);
  };

  const onChangeStatusConfirm = async () => {
    if (!selectedBlogComment || !nextStatus) return;

    setIsLoading(true);
    const response =
      nextStatus === BlogCommentStatus.APPROVED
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
    onChangeStatus,
    onDelete,
  );
  const blogComments = useMemo(
    () => flattenReplies(response.data || []),
    [response.data],
  );
  const table = useTable<BlogComment>(blogComments, columns);
  const statusLabel =
    nextStatus === BlogCommentStatus.APPROVED ? "Approve" : "Reject";

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Review and moderate comments on this blog"
        searchPlaceholder="Search by comment or email"
        onSearch={(query) => setParams({ search: query, page: "1" })}
      >
        <StatusFilter options={BLOG_COMMENT_STATUS_OPTIONS} />
      </TableHeader>

      <CommonTable<BlogComment> table={table} errorMessage={errorMessage} />

      <CommonPagination total={response.total} page={page} limit={limit} />

      <ConfirmModal
        title={`${statusLabel} this comment?`}
        subtitle={`Are you sure you want to ${statusLabel.toLowerCase()} this comment?`}
        confirmLabel={statusLabel}
        isOpen={nextStatus !== undefined}
        onClose={handleClose}
        onConfirm={onChangeStatusConfirm}
        variant={
          nextStatus === BlogCommentStatus.REJECTED ? "destructive" : "default"
        }
        isLoading={isLoading}
      />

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
