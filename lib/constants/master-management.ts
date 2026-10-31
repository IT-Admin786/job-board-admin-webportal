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
  DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  XLS = "application/vnd.ms-excel",
  XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  PPTX = "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  TXT = "text/plain",
  CSV = "text/csv",
}

export const MEDIA_IMAGE_MIME_TYPES = [
  MediaMimeType.JPEG,
  MediaMimeType.PNG,
  MediaMimeType.WEBP,
  MediaMimeType.GIF,
];

const MB = 1024 * 1024;
export const IMAGE_MAX_SIZE = 10 * MB;
const VIDEO_MAX_SIZE = 250 * MB;
const DOCUMENT_MAX_SIZE = 25 * MB;
const TEXT_MAX_SIZE = 5 * MB;

export const MEDIA_MAX_FILE_SIZES = {
  [MediaMimeType.JPEG]: IMAGE_MAX_SIZE,
  [MediaMimeType.PNG]: IMAGE_MAX_SIZE,
  [MediaMimeType.WEBP]: IMAGE_MAX_SIZE,
  [MediaMimeType.GIF]: IMAGE_MAX_SIZE,
  [MediaMimeType.MP4]: VIDEO_MAX_SIZE,
  [MediaMimeType.WEBM]: VIDEO_MAX_SIZE,
  [MediaMimeType.PDF]: DOCUMENT_MAX_SIZE,
  [MediaMimeType.DOCX]: DOCUMENT_MAX_SIZE,
  [MediaMimeType.XLS]: DOCUMENT_MAX_SIZE,
  [MediaMimeType.XLSX]: DOCUMENT_MAX_SIZE,
  [MediaMimeType.PPTX]: DOCUMENT_MAX_SIZE,
  [MediaMimeType.TXT]: TEXT_MAX_SIZE,
  [MediaMimeType.CSV]: TEXT_MAX_SIZE,
} satisfies Record<MediaMimeType, number>;

export const MEDIA_FILE_DESCRIPTION = `Images up to ${formatFileSize(IMAGE_MAX_SIZE)}, videos up to ${formatFileSize(VIDEO_MAX_SIZE)}, PDF/DOCX/XLS/XLSX/PPTX up to ${formatFileSize(DOCUMENT_MAX_SIZE)}, TXT/CSV up to ${formatFileSize(TEXT_MAX_SIZE)}`;

export const MEDIA_ALT_TEXT_MAX_LENGTH = 255;
