"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Copy, ExternalLink, Pencil, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonPagination,
  CommonTable,
  ConfirmModal,
  DropdownFilter,
  TableHeader,
} from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MediaEditModal } from "@/app/(home)/master-management/media/media-edit-modal";
import { MediaPreview } from "@/app/(home)/master-management/media/media-preview";
import { MediaUploadModal } from "@/app/(home)/master-management/media/media-upload-modal";
import { MediaViewModal } from "@/app/(home)/master-management/media/media-view-modal";

import { deleteMedia, restoreMedia } from "@/lib/api/master-management/media";
import { DateFormat } from "@/lib/constants";
import { MEDIA_TYPE_OPTIONS } from "@/lib/constants/master-management";
import { Media } from "@/lib/schemas/master-management/media";
import { ActionOption } from "@/lib/types";
import {
  capitalize,
  formatFileSize,
  getApiMessage,
  safeDateFormat,
} from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

interface MediaColumnActions {
  onView: (media: Media) => void;
  onCopyUrl: (media: Media) => void;
  onEdit: (media: Media) => void;
  onDelete: (media: Media) => void;
}

function getMediaColumns({
  onView,
  onCopyUrl,
  onEdit,
  onDelete,
}: MediaColumnActions): ColumnDef<Media>[] {
  return [
    {
      id: "preview",
      header: "Preview",
      cell: ({ row }) => (
        <Button
          type="button"
          variant="ghost"
          aria-label={`View ${row.original.fileName}`}
          onClick={() => onView(row.original)}
        >
          <MediaPreview media={row.original} className="object-cover" />
        </Button>
      ),
    },
    {
      accessorKey: "fileName",
      header: "File Name",
      enableSorting: true,
    },
    {
      accessorKey: "mediaType",
      header: "Type",
      cell: ({ row }) => (
        <Badge variant="secondary">{capitalize(row.original.mediaType)}</Badge>
      ),
    },
    {
      accessorKey: "fileSize",
      header: "Size",
      cell: ({ row }) => formatFileSize(row.original.fileSize),
    },
    {
      accessorKey: "altText",
      header: "Alt Text",
      cell: ({ row }) => row.original.altText || "-",
    },
    {
      accessorKey: "createdAt",
      header: "Uploaded On",
      cell: ({ row }) =>
        safeDateFormat(row.original.createdAt, DateFormat.DATE_TIME),
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const media = row.original;
        const actions: ActionOption[] = [
          {
            label: "Copy URL",
            icon: Copy,
            onClick: () => onCopyUrl(media),
          },
          {
            label: "Open",
            icon: ExternalLink,
            onClick: () =>
              window.open(media.fileUrl, "_blank", "noopener,noreferrer"),
          },
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(media),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(media),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface MediaListProps {
  response: ApiPaginationResponse<Media[]>;
}

export function MediaList({ response }: MediaListProps) {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<Media>();

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const handleClose = () => {
    setIsViewModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedMedia(undefined);
  };

  const onView = (media: Media) => {
    setSelectedMedia(media);
    setIsViewModalOpen(true);
  };

  const onCopyUrl = async (media: Media) => {
    await navigator.clipboard.writeText(media.fileUrl);
    toast.success("Media URL copied");
  };

  const onEdit = (media: Media) => {
    setSelectedMedia(media);
    setIsEditModalOpen(true);
  };

  const onDelete = (media: Media) => {
    setSelectedMedia(media);
    setIsDeleteModalOpen(true);
  };

  const onRestore = async (media: Media) => {
    const restoreResponse = await restoreMedia(media.mediaId);

    if (!restoreResponse.success) {
      toast.error(getApiMessage(restoreResponse));
      return;
    }
    router.refresh();
    toast.success(getApiMessage(restoreResponse));
  };

  const onDeleteConfirm = async () => {
    if (!selectedMedia) {
      return;
    }

    setIsDeleteLoading(true);
    const deleteResponse = await deleteMedia(selectedMedia.mediaId);
    setIsDeleteLoading(false);

    if (!deleteResponse.success) {
      toast.error(getApiMessage(deleteResponse));
      return;
    }

    const deletedMedia = selectedMedia;
    handleClose();
    router.refresh();
    toast.success(getApiMessage(deleteResponse), {
      action: { label: "Undo", onClick: () => onRestore(deletedMedia) },
    });
  };

  const columns = getMediaColumns({
    onView,
    onCopyUrl,
    onEdit,
    onDelete,
  });
  const table = useTable<Media>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage images, videos and documents used across the portal"
        addLabel="Upload Media"
        onAdd={() => setIsUploadModalOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <DropdownFilter
          label="Type"
          paramKey="mediaType"
          options={MEDIA_TYPE_OPTIONS}
        />
      </TableHeader>

      <CommonTable<Media> table={table} errorMessage={errorMessage} />

      <CommonPagination total={response.total} page={page} limit={limit} />

      <MediaUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />

      <MediaViewModal
        media={selectedMedia}
        isOpen={isViewModalOpen}
        onClose={handleClose}
      />

      <MediaEditModal
        media={selectedMedia}
        isOpen={isEditModalOpen}
        onClose={handleClose}
      />

      <ConfirmModal
        title="Delete this Media?"
        subtitle="Media used in a blog can't be deleted. Remove it from those blogs first."
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
