"use client";

import { Check, Video } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { SearchBox } from "@/components/common/search-box";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

import { getMedia } from "@/lib/api/master-management/media";
import { Media } from "@/lib/schemas/master-management/media";
import { MediaType } from "@/lib/types/master-management";
import { cn } from "@/lib/utils";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";

const MEDIA_PAGE_LIMIT = "24";
const LOADING_SKELETON_COUNT = 8;

export type MediaPickerType = MediaType.IMAGE | MediaType.VIDEO;

const MEDIA_PICKER_LABELS: Record<
  MediaPickerType,
  { singular: string; plural: string }
> = {
  [MediaType.IMAGE]: { singular: "Image", plural: "Images" },
  [MediaType.VIDEO]: { singular: "Video", plural: "Videos" },
};

export interface MediaPickerSelection {
  added: Media[];
  removedUrls: string[];
}

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (selection: MediaPickerSelection) => void;
  mediaType: MediaPickerType;
  multiple?: boolean;
  defaultSelectedUrls?: string[];
}

export function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
  mediaType,
  multiple = false,
  defaultSelectedUrls = [],
}: MediaPickerModalProps) {
  const [search, setSearch] = useState("");
  const [selectedUrls, setSelectedUrls] = useState(
    () => new Set(defaultSelectedUrls),
  );
  const [addedMedia, setAddedMedia] = useState<Media[]>([]);
  const labels = MEDIA_PICKER_LABELS[mediaType];

  const { data, onScroll, isLoading, isFetching } = useInfiniteScroll<Media>({
    queryKey: ["media", mediaType, search],
    queryFn: async ({ pageParam }) =>
      (
        await getMedia({
          page: String(pageParam),
          limit: MEDIA_PAGE_LIMIT,
          search,
          mediaType,
        })
      ).data ?? [],
  });

  const mediaItems = data?.pages.flat() ?? [];

  const removedUrls = defaultSelectedUrls.filter(
    (url) => !selectedUrls.has(url),
  );
  const hasChanges = addedMedia.length > 0 || removedUrls.length > 0;

  const isSelected = (media: Media) => selectedUrls.has(media.fileUrl);

  const confirmSelection = (selection: MediaPickerSelection) => {
    onSelect(selection);
    onClose();
  };

  const toggleMediaSelection = (media: Media) => {
    const isNowSelected = !isSelected(media);
    const isAlreadyInContent = defaultSelectedUrls.includes(media.fileUrl);

    setSelectedUrls((current) => {
      const next = new Set(current);
      if (isNowSelected) {
        next.add(media.fileUrl);
      } else {
        next.delete(media.fileUrl);
      }
      return next;
    });

    if (!isAlreadyInContent) {
      setAddedMedia((current) =>
        isNowSelected
          ? [...current, media]
          : current.filter(({ fileUrl }) => fileUrl !== media.fileUrl),
      );
    }
  };

  const onMediaClick = (media: Media) =>
    multiple
      ? toggleMediaSelection(media)
      : confirmSelection({ added: [media], removedUrls: [] });

  const confirmLabel =
    removedUrls.length > 0
      ? "Update"
      : `Insert${addedMedia.length > 0 ? ` (${addedMedia.length})` : ""}`;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalHeader
        title={`Select ${multiple ? labels.plural : labels.singular}`}
        subtitle={
          multiple
            ? `Ticked ${labels.plural.toLowerCase()} are in the content. Click to add or remove them.`
            : undefined
        }
      />
      <SearchBox
        placeholder={`Search ${labels.plural.toLowerCase()}...`}
        onSearch={setSearch}
        isLoading={isFetching && !isLoading}
      />
      <div
        onScroll={onScroll}
        className="grid max-h-96 grid-cols-2 gap-2 overflow-y-auto p-0.5 sm:grid-cols-4"
      >
        {mediaItems.map((media) => (
          <button
            key={media.mediaId}
            type="button"
            title={media.fileName}
            aria-pressed={multiple ? isSelected(media) : undefined}
            className={cn(
              "relative aspect-square overflow-hidden rounded-md border border-border transition hover:ring-2 hover:ring-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isSelected(media) && "ring-2 ring-primary",
            )}
            onClick={() => onMediaClick(media)}
          >
            {mediaType === MediaType.VIDEO ? (
              <>
                <video
                  src={media.fileUrl}
                  muted
                  preload="metadata"
                  className="absolute inset-0 size-full object-cover"
                />
                <Badge
                  variant="secondary"
                  className="absolute bottom-1.5 left-1.5 size-5 p-0"
                >
                  <Video />
                </Badge>
              </>
            ) : (
              <Image
                src={media.fileUrl}
                alt={media.altText || media.fileName}
                fill
                unoptimized
                className="object-cover"
              />
            )}
            {isSelected(media) && (
              <Badge className="absolute top-1.5 right-1.5 size-5 p-0">
                <Check />
              </Badge>
            )}
          </button>
        ))}
        {isLoading &&
          Array.from({ length: LOADING_SKELETON_COUNT }, (_, index) => (
            <Skeleton key={index} className="aspect-square" />
          ))}
      </div>
      {!isLoading && mediaItems.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No {labels.plural.toLowerCase()} found.
        </p>
      )}
      {multiple && (
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            disabled={!hasChanges}
            onClick={() => confirmSelection({ added: addedMedia, removedUrls })}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      )}
    </Modal>
  );
}
