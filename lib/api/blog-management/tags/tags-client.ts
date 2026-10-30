import { Tag, tagApiDataSchema, TagFormValues } from "@/lib/schemas/blogs";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getTagsClient(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<Tag[]>> {
  try {
    const response = await api({ path: "/tags", query });

    return {
      ...response,
      data: response?.data ? tagApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createTag(tag: TagFormValues): Promise<ApiResponse<Tag>> {
  try {
    return await api({
      path: "/tags",
      method: RequestMethod.POST,
      body: tag,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateTag(
  tagId: string,
  tag: TagFormValues,
): Promise<ApiResponse<Tag>> {
  try {
    return await api({
      path: `/tags/${tagId}`,
      method: RequestMethod.PUT,
      body: tag,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteTag(tagId: string): Promise<ApiResponse> {
  try {
    return await api({
      path: `/tags/${tagId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateTag(tagId: string): Promise<ApiResponse<Tag>> {
  try {
    return await api({
      path: `/tags/${tagId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateTag(tagId: string): Promise<ApiResponse<Tag>> {
  try {
    return await api({
      path: `/tags/${tagId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreTag(tagId: string): Promise<ApiResponse> {
  try {
    return await api({
      path: `/tags/${tagId}/restore`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
