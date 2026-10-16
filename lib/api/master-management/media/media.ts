"use server";

import {
  Media,
  mediaApiDataSchema,
  mediaApiSchema,
} from "@/lib/schemas/master-management/media";
import { MediaQueryParams } from "@/lib/types/master-management";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getMedia(
  query: MediaQueryParams,
): Promise<ApiPaginationResponse<Media[]>> {
  try {
    const response = await serverApi({ path: "/media", query });
    return {
      ...response,
      data: response?.data ? mediaApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getMediaById(
  mediaId: string,
): Promise<ApiResponse<Media>> {
  try {
    const response = await serverApi({ path: `/media/${mediaId}` });
    return {
      ...response,
      data: response?.data ? mediaApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
