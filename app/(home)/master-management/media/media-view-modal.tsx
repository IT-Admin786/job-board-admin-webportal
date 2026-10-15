import { ExternalLink, FileText } from "lucide-react";
import Image from "next/image";

import { Modal, ModalHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { MediaMimeType } from "@/lib/constants/master-management";
import { Media } from "@/lib/schemas/master-management/media";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { MediaType } from "@/lib/types/master-management";
import { capitalize, formatFileSize } from "@/lib/utils";

const BROWSER_VIEWABLE_DOCUMENT_MIME_TYPES: string[] = [
  MediaMimeType.PDF,
  MediaMimeType.TXT,
];

type MediaViewModalProps = ModalPropsWithoutChildren & {
  media?: Media;
};

interface MediaViewContentProps {
  media: Media;
}

function MediaViewContent({ media }: MediaViewContentProps) {
  if (media.mediaType === MediaType.IMAGE) {
    return (
      <Image
        src={media.fileUrl}
        alt={media.altText || media.fileName}
        width={0}
        height={0}
        sizes="100vw"
        unoptimized
        className="h-auto max-h-128 w-full rounded-md object-contain"
      />
    );
  }

  if (media.mediaType === MediaType.VIDEO) {
    return (
      <video
        src={media.fileUrl}
        controls
        autoPlay
        className="max-h-128 w-full rounded-md bg-black"
      />
    );
  }

  if (
    media.mimeType &&
    BROWSER_VIEWABLE_DOCUMENT_MIME_TYPES.includes(media.mimeType)
  ) {
    return (
      <iframe
        src={media.fileUrl}
        title={media.fileName}
        className="h-128 w-full rounded-md border border-border bg-white"
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-2 rounded-md border border-border bg-muted px-4 py-12 text-center text-muted-foreground">
      <FileText className="size-10" />
      <p>Preview is not available for this file type.</p>
    </div>
  );
}

export function MediaViewModal({ media, ...props }: MediaViewModalProps) {
  return (
    <Modal {...props} className="sm:max-w-3xl">
      <ModalHeader
        title={<span className="break-all">{media?.fileName}</span>}
        subtitle={
          media &&
          `${capitalize(media.mediaType)} · ${formatFileSize(media.fileSize)}`
        }
      />
      {media && <MediaViewContent media={media} />}
      <DialogFooter>
        <Button
          variant="outline"
          onClick={() =>
            media && window.open(media.fileUrl, "_blank", "noopener,noreferrer")
          }
        >
          <ExternalLink />
          Open in New Tab
        </Button>
      </DialogFooter>
    </Modal>
  );
}
