"use client";

import { ColumnDef } from "@tanstack/react-table";
import {
  Archive,
  ArchiveRestore,
  MessageSquare,
  Pencil,
  Send,
  Trash,
} from "lucide-react";
import { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonTable,
  ConfirmModal,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { Badge } from "@/components/ui/badge";

import {
  archiveBlog,
  deleteBlog,
  publishBlog,
  unArchiveBlog,
} from "@/lib/api/blog-management/blogs";
import { BLOG_STATUS_OPTIONS } from "@/lib/constants/blog-management";
import { PATHS } from "@/lib/constants/common";
import { Blog } from "@/lib/schemas/blogs";
import { ActionOption } from "@/lib/types";
import { BlogStatus } from "@/lib/types/blog-management";
import { debugLog, getApiMessage } from "@/lib/utils";
import { getBlogStatusBadgeVariant } from "@/lib/utils/blog-management";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getBlogColumns(
  onEdit: (blog: Blog) => void,
  onViewComments: (blog: Blog) => void,
  onDelete: (blog: Blog) => void,
  onArchive: (blog: Blog) => void,
  onUnArchiveBlog: (blog: Blog) => void,
  onPublish: (blog: Blog) => void,
): ColumnDef<Blog>[] {
  return [
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "slug",
      header: "Slug",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <Badge
          variant={getBlogStatusBadgeVariant(row.original.status)}
          className="capitalize"
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const blog = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(blog),
          },
          {
            label: "Comments",
            icon: MessageSquare,
            onClick: () => onViewComments(blog),
          },
          ...(blog.status === BlogStatus.DRAFT
            ? [
                {
                  label: "Publish",
                  icon: Send,
                  onClick: () => onPublish(blog),
                },
              ]
            : []),
          ...(blog.status === BlogStatus.ARCHIVED
            ? [
                {
                  label: "Restore",
                  icon: ArchiveRestore,
                  onClick: () => onUnArchiveBlog(blog),
                },
              ]
            : [
                {
                  label: "Archive",
                  icon: Archive,
                  onClick: () => onArchive(blog),
                },
              ]),
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(blog),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface BlogListProps {
  response: ApiPaginationResponse<Blog[]>;
}
const BlogList = ({ response }: BlogListProps) => {
  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  debugLog.info("BlogList", { response, total, page, limit });

  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const [selectedBlog, setSelectedBlog] = useState<Blog>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isArchiveModalOpen, setIsArchiveModalOpen] = useState<boolean>(false);
  const [isunArchiveModalOpen, setIsunArchiveModalOpen] =
    useState<boolean>(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState<boolean>(false);

  const handleClose = () => {
    setIsDeleteModalOpen(false);
    setIsArchiveModalOpen(false);
    setIsunArchiveModalOpen(false);
    setIsPublishModalOpen(false);
    setSelectedBlog(undefined);
  };

  const onEdit = (blog: Blog) => {
    router.push(
      PATHS.BLOG_MANAGEMENT.BLOG_UPDATE.replace(":id", blog.blogId) as Route,
    );
  };

  const onViewComments = (blog: Blog) => {
    router.push(
      PATHS.BLOG_MANAGEMENT.BLOG_COMMENTS.replace(":id", blog.blogId) as Route,
    );
  };

  const onArchive = async (blog: Blog) => {
    setSelectedBlog(blog);
    setIsArchiveModalOpen(true);
  };
  const onPublish = (blog: Blog) => {
    setSelectedBlog(blog);
    setIsPublishModalOpen(true);
  };
  const onRestore = (blog: Blog) => {
    setSelectedBlog(blog);
    setIsunArchiveModalOpen(true);
  };
  const onDelete = (blog: Blog) => {
    setSelectedBlog(blog);
    setIsDeleteModalOpen(true);
  };

  const onArchiveConfirm = async () => {
    if (!selectedBlog) return;
    setIsLoading(true);
    const response = await archiveBlog(selectedBlog.blogId);
    if (response.success) {
      toast.success(getApiMessage(response));
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsLoading(false);
    handleClose();
  };
  const onPublishConfirm = async () => {
    if (!selectedBlog) return;
    setIsLoading(true);
    const response = await publishBlog(selectedBlog.blogId);
    if (response.success) {
      toast.success(getApiMessage(response));
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsLoading(false);
    handleClose();
  };
  const onRestoreConfirm = async () => {
    if (!selectedBlog) return;
    setIsLoading(true);
    const response = await unArchiveBlog(selectedBlog.blogId);
    if (response.success) {
      toast.success(getApiMessage(response));
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsLoading(false);
    handleClose();
  };

  const onDeleteConfirm = async () => {
    setIsLoading(true);
    if (selectedBlog) {
      const response = await deleteBlog(selectedBlog.blogId);

      if (response.success) {
        toast.success(getApiMessage(response));
        handleClose();
        router.refresh();
      } else {
        toast.error(getApiMessage(response));
      }
    }
    setIsLoading(false);
  };

  const columns = getBlogColumns(
    onEdit,
    onViewComments,
    onDelete,
    onArchive,
    onRestore,
    onPublish,
  );
  const table = useTable<Blog>(response.data || [], columns);
  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage Blogs here"
        addLabel="Add Blogs"
        onAdd={() => router.push(PATHS.BLOG_MANAGEMENT.BLOG_CREATE)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter options={BLOG_STATUS_OPTIONS} />
      </TableHeader>

      <CommonTable<Blog> table={table} errorMessage={errorMessage} />
      <ConfirmModal
        title="Archive this blog?"
        subtitle="Are you sure you want to archive this blog?"
        isOpen={isArchiveModalOpen}
        onClose={handleClose}
        onConfirm={onArchiveConfirm}
        variant="default"
        isLoading={isLoading}
      />
      <ConfirmModal
        title="Publish this blog?"
        subtitle="Are you sure you want to publish this blog? It will be visible to everyone."
        confirmLabel="Publish"
        isOpen={isPublishModalOpen}
        onClose={handleClose}
        onConfirm={onPublishConfirm}
        isLoading={isLoading}
      />
      <ConfirmModal
        title="Restore this blog?"
        subtitle="Are you sure you want to restore this blog?"
        isOpen={isunArchiveModalOpen}
        onClose={handleClose}
        onConfirm={onRestoreConfirm}
        variant="default"
        isLoading={isLoading}
      />
      <ConfirmModal
        title="Delete this blog?"
        subtitle="Are you sure you want to delete this blog?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isLoading}
      />
    </div>
  );
};

export { BlogList };
