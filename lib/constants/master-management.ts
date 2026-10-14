import { SelectOption } from "@/lib/types";
import { MediaType } from "@/lib/types/master-management";
import { capitalize } from "@/lib/utils";

export const MEDIA_TYPE_OPTIONS: SelectOption[] = Object.values(MediaType).map(
  (mediaType) => ({ value: mediaType, label: capitalize(mediaType) }),
);

export const MEDIA_ACCEPTED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "video/mp4",
  "video/webm",
];

export const MEDIA_MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export const MEDIA_ALT_TEXT_MAX_LENGTH = 255;
