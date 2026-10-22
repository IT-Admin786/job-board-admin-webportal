"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonPagination,
  CommonTable,
  ConfirmModal,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { SwitchInput } from "@/components/common/switch-input";
import { TagModal } from "@/components/features";

import {
  activateTag,
  deactivateTag,
  deleteTag,
  restoreTag,
} from "@/lib/api/blog-management/tags";
import { Tag } from "@/lib/schemas/blogs";
import { ActionOption, StatusEnum } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getTagColumns(
  onEdit: (tag: Tag) => void,
  onDelete: (tag: Tag) => void,
  onToggleStatus: (tag: Tag) => void,
): ColumnDef<Tag>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "status",
      header: "Status",
      enableSorting: false,
      cell: ({ row }) => {
        const isActive = row.original.status === StatusEnum.ACTIVE;

        return (
          <SwitchInput
            label=""
            aria-label="Toggle tag status"
            startLabel={isActive ? "Active" : "Inactive"}
            checked={isActive}
            onCheckedChange={() => onToggleStatus(row.original)}
          />
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const tag = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(tag),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(tag),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface TagListProps {
  response: ApiPaginationResponse<Tag[]>;
}

export function TagList({ response }: TagListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedTag, setSelectedTag] = useState<Tag>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);
  const [isStatusLoading, setIsStatusLoading] = useState<boolean>(false);

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;
  const isSelectedTagActive = selectedTag?.status === StatusEnum.ACTIVE;

  const handleClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedTag(undefined);
  };

  const onEdit = (tag: Tag) => {
    setSelectedTag(tag);
    setIsOpen(true);
  };

  const onDelete = (tag: Tag) => {
    setSelectedTag(tag);
    setIsDeleteModalOpen(true);
  };

  const onToggleStatus = (tag: Tag) => {
    setSelectedTag(tag);
    setIsStatusModalOpen(true);
  };

  const onRestore = async (tag: Tag) => {
    const restoreResponse = await restoreTag(tag.tagId);

    if (!restoreResponse.success) {
      toast.error(getApiMessage(restoreResponse));
      return;
    }
    router.refresh();
    toast.success(getApiMessage(restoreResponse));
  };

  const onDeleteConfirm = async () => {
    if (!selectedTag) {
      return;
    }

    setIsDeleteLoading(true);
    const deleteResponse = await deleteTag(selectedTag.tagId);
    setIsDeleteLoading(false);

    if (!deleteResponse.success) {
      toast.error(getApiMessage(deleteResponse));
      return;
    }

    const deletedTag = selectedTag;
    handleClose();
    router.refresh();
    toast.success(getApiMessage(deleteResponse), {
      action: { label: "Undo", onClick: () => onRestore(deletedTag) },
    });
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedTag) {
      return;
    }

    setIsStatusLoading(true);
    const statusResponse = isSelectedTagActive
      ? await deactivateTag(selectedTag.tagId)
      : await activateTag(selectedTag.tagId);
    setIsStatusLoading(false);

    if (!statusResponse.success) {
      toast.error(getApiMessage(statusResponse));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(statusResponse));
  };

  const columns = getTagColumns(onEdit, onDelete, onToggleStatus);
  const table = useTable<Tag>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Tag"
        subtitle="Manage blog tags here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<Tag> table={table} errorMessage={errorMessage} />

      <CommonPagination total={response.total} page={page} limit={limit} />

      <TagModal
        defaultValues={selectedTag}
        isOpen={isOpen}
        onClose={handleClose}
      />

      <ConfirmModal
        title="Delete this tag?"
        subtitle="Tags assigned to a blog can't be deleted. Deactivate them instead."
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={
          isSelectedTagActive ? "Deactivate this tag?" : "Activate this tag?"
        }
        subtitle={
          isSelectedTagActive
            ? "Deactivated tags stay on their blogs but can't be assigned to new ones."
            : "Active tags can be assigned to blogs again."
        }
        confirmLabel={isSelectedTagActive ? "Deactivate" : "Activate"}
        isOpen={isStatusModalOpen}
        onClose={handleClose}
        onConfirm={onToggleStatusConfirm}
        variant={isSelectedTagActive ? "destructive" : "default"}
        isLoading={isStatusLoading}
      />
    </div>
  );
}
