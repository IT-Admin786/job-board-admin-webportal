import { FileText } from "lucide-react";
import Image from "next/image";

import { Media } from "@/lib/schemas/master-management/media";
import { MediaType } from "@/lib/types/master-management";
import { cn } from "@/lib/utils";

const THUMBNAIL_SIZE_PX = 48;

interface MediaPreviewProps {
  media: Media;
  className?: string;
}

export function MediaPreview({ media, className }: MediaPreviewProps) {
  const previewClassName = cn(
    "size-12 rounded-md border border-border bg-muted object-cover",
    className,
  );

  if (media.mediaType === MediaType.DOCUMENT) {
    return (
      <a
        href={media.fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${media.fileName}`}
        className={cn(
          previewClassName,
          "flex min-h-12 items-center justify-center text-muted-foreground hover:text-foreground",
        )}
      >
        <FileText className="size-6" />
      </a>
    );
  }

  if (media.mediaType === MediaType.VIDEO) {
    return (
      <video
        src={media.fileUrl}
        muted
        preload="metadata"
        className={previewClassName}
      />
    );
  }

  return (
    <Image
      src={media.fileUrl}
      alt={media.altText || media.fileName}
      width={THUMBNAIL_SIZE_PX}
      height={THUMBNAIL_SIZE_PX}
      unoptimized
      className={previewClassName}
    />
  );
}
