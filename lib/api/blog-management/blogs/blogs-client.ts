import { ApiBlog } from "@/lib/schemas/blogs";
import { RequestMethod } from "@/lib/types/api";
import { BlogRequestPayload } from "@/lib/types/blog-management";
import { handleApiError, toFormData } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createBlog(
  blog: BlogRequestPayload,
): Promise<ApiResponse<ApiBlog>> {
  try {
    return await api({
      path: "/blogs",
      method: RequestMethod.POST,
      body: toFormData({ ...blog }),
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateBlog(
  blogId: string,
  blog: BlogRequestPayload,
): Promise<ApiResponse<ApiBlog>> {
  try {
    return await api({
      path: `/blogs/${blogId}`,
      method: RequestMethod.PUT,
      body: toFormData({ ...blog }),
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteBlog(
  blogId: string,
): Promise<ApiResponse<ApiBlog>> {
  try {
    return await api({
      path: `/blogs/${blogId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
export async function publishBlog(
  blogId: string,
): Promise<ApiResponse<ApiBlog>> {
  try {
    return await api({
      path: `/blogs/${blogId}/publish`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function archiveBlog(
  blogId: string,
): Promise<ApiResponse<ApiBlog>> {
  try {
    return await api({
      path: `/blogs/${blogId}/archive`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
export async function unArchiveBlog(
  blogId: string,
): Promise<ApiResponse<ApiBlog>> {
  try {
    return await api({
      path: `/blogs/${blogId}/unarchive`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
export async function restoreBlog(
  blogId: string,
): Promise<ApiResponse<ApiBlog>> {
  try {
    return await api({
      path: `/blogs/${blogId}/restore`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
