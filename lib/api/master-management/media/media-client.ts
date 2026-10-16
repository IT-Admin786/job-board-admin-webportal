import {
  Media,
  MediaUploadFormValues,
} from "@/lib/schemas/master-management/media";
import { RequestMethod } from "@/lib/types/api";
import { MediaPutPayload } from "@/lib/types/master-management";
import { handleApiError, toFormData } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function uploadMedia({
  file,
  altText,
}: MediaUploadFormValues): Promise<ApiResponse<Media>> {
  try {
    return await api({
      path: "/media",
      method: RequestMethod.POST,
      body: toFormData({ file, altText: altText || undefined }),
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateMedia({
  mediaId,
  media,
}: MediaPutPayload): Promise<ApiResponse<Media>> {
  try {
    return await api({
      path: `/media/${mediaId}`,
      method: RequestMethod.PUT,
      body: media.file ? toFormData(media) : { altText: media.altText },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteMedia(mediaId: string): Promise<ApiResponse> {
  try {
    return await api({
      path: `/media/${mediaId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreMedia(mediaId: string): Promise<ApiResponse> {
  try {
    return await api({
      path: `/media/${mediaId}/restore`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
