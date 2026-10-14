import { MediaUpdateFormValues } from "@/lib/schemas/master-management/media";

export enum MediaType {
  ALL = "all",
  IMAGE = "image",
  VIDEO = "video",
}

export type MediaQueryParams = BaseApiQueryParams & {
  mediaType?: Exclude<MediaType, MediaType.ALL>;
};

export type MediaPutPayload = {
  mediaId: string;
  media: MediaUpdateFormValues;
};
