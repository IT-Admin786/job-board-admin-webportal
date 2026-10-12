"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { SearchBox } from "@/components/common/search-box";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

import { getImages } from "@/lib/api/media";
import { ApiImage } from "@/lib/schemas/media";
import { cn } from "@/lib/utils";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";

const IMAGES_PAGE_LIMIT = "24";
const LOADING_SKELETON_COUNT = 8;

interface ImagePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (images: ApiImage[]) => void;
  multiple?: boolean;
}

export function ImagePickerModal({
  isOpen,
  onClose,
  onSelect,
  multiple = false,
}: ImagePickerModalProps) {
  const [search, setSearch] = useState("");
  const [selectedImages, setSelectedImages] = useState<ApiImage[]>([]);

  const { data, onScroll, isLoading, isFetching } = useInfiniteScroll<ApiImage>(
    {
      queryKey: ["images", search],
      queryFn: async ({ pageParam }) =>
        (
          await getImages({
            page: String(pageParam),
            limit: IMAGES_PAGE_LIMIT,
            search,
          })
        ).data ?? [],
    },
  );

  const images = data?.pages.flat() ?? [];

  const isSelected = (image: ApiImage) =>
    selectedImages.some(({ id }) => id === image.id);

  const confirmSelection = (imagesToInsert: ApiImage[]) => {
    onSelect(imagesToInsert);
    onClose();
  };

  const toggleImageSelection = (image: ApiImage) =>
    setSelectedImages((current) =>
      isSelected(image)
        ? current.filter(({ id }) => id !== image.id)
        : [...current, image],
    );

  const onImageClick = (image: ApiImage) =>
    multiple ? toggleImageSelection(image) : confirmSelection([image]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalHeader
        title={multiple ? "Select Images" : "Select Image"}
        subtitle={
          multiple ? "Click images to select, then insert them." : undefined
        }
      />
      <SearchBox
        placeholder="Search images..."
        onSearch={setSearch}
        isLoading={isFetching && !isLoading}
      />
      <div
        onScroll={onScroll}
        className="grid max-h-96 grid-cols-2 gap-2 overflow-y-auto p-0.5 sm:grid-cols-4"
      >
        {images.map((image) => (
          <button
            key={image.id}
            type="button"
            title={image.name}
            aria-pressed={multiple ? isSelected(image) : undefined}
            className={cn(
              "relative aspect-square overflow-hidden rounded-md border border-border transition hover:ring-2 hover:ring-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isSelected(image) && "ring-2 ring-primary",
            )}
            onClick={() => onImageClick(image)}
          >
            <Image
              src={image.url}
              alt={image.name}
              fill
              unoptimized
              className="object-cover"
            />
            {isSelected(image) && (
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
      {!isLoading && images.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          No images found.
        </p>
      )}
      {multiple && (
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            disabled={selectedImages.length === 0}
            onClick={() => confirmSelection(selectedImages)}
          >
            Insert{selectedImages.length > 0 && ` (${selectedImages.length})`}
          </Button>
        </DialogFooter>
      )}
    </Modal>
  );
}
