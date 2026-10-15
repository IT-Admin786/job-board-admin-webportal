import { SelectOption } from "@/lib/types";
import { MediaType } from "@/lib/types/master-management";
import { capitalize, formatFileSize } from "@/lib/utils";

export const MEDIA_TYPE_OPTIONS: SelectOption[] = Object.values(MediaType).map(
  (mediaType) => ({ value: mediaType, label: capitalize(mediaType) }),
);

export enum MediaMimeType {
  JPEG = "image/jpeg",
  PNG = "image/png",
  WEBP = "image/webp",
  GIF = "image/gif",
  MP4 = "video/mp4",
  WEBM = "video/webm",
  PDF = "application/pdf",
  DOC = "application/msword",
  DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  TXT = "text/plain",
}

export const MEDIA_MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export const MEDIA_FILE_DESCRIPTION = `JPEG, PNG, WebP, GIF, MP4, WebM, PDF, DOC, DOCX or TXT up to ${formatFileSize(MEDIA_MAX_FILE_SIZE_BYTES)}`;

export const MEDIA_ALT_TEXT_MAX_LENGTH = 255;
