"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { Route } from "next";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonTable,
  ConfirmModal,
  TableHeader,
} from "@/components/common";

import { PATHS } from "@/lib/constants/common";
import { Blog } from "@/lib/schemas/blogs";
import { ActionOption } from "@/lib/types";
import { debugLog, getApiMessage } from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getBlogColumns(
  onEdit: (blog: Blog) => void,
  onDelete: (blog: Blog) => void,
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
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  const handleClose = () => {
    setIsDeleteModalOpen(false);
    setSelectedBlog(undefined);
  };

  const onEdit = (blog: Blog) => {
    router.push(
      PATHS.BLOG_MANAGEMENT.BLOG_UPDATE.replace(":id", blog.blogId) as Route,
    );
  };

  const onDelete = (blog: Blog) => {
    setSelectedBlog(blog);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedBlog) {
      //   const response = await deleteBlog(selectedBlog);

      if (response.success) {
        toast.success(getApiMessage(response));
        handleClose();
        router.refresh();
      } else {
        toast.error(getApiMessage(response));
      }
    }
    setIsDeleteLoading(false);
  };

  const columns = getBlogColumns(onEdit, onDelete);
  const table = useTable<Blog>(response.data || [], columns);
  return (
    <>
      <TableHeader
        subtitle="Manage Blogs here"
        addLabel="Add Blogs"
        onAdd={() => router.push(PATHS.BLOG_MANAGEMENT.BLOG_CREATE)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<Blog> table={table} errorMessage={errorMessage} />
      <ConfirmModal
        title="Delete this blog?"
        subtitle="Are you sure you want to delete this blog?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </>
  );
};

export { BlogList };
