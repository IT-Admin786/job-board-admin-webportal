"use server";

import z from "zod";

import { ApiBlogComment, blogCommentApiSchema } from "@/lib/schemas/blogs";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getBlogComments(
  blogId: string,
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiBlogComment[]>> {
  try {
    const response = await serverApi({
      path: `/blogs/${blogId}/comments`,
      query,
    });

    return {
      ...response,
      data: response?.data
        ? z.array(blogCommentApiSchema).parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getBlogCommentById(
  blogId: string,
  blogCommentId: string,
): Promise<ApiResponse<ApiBlogComment>> {
  try {
    const response = await serverApi({
      path: `/blogs/${blogId}/comments/${blogCommentId}`,
    });

    return {
      ...response,
      data: response?.data
        ? blogCommentApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
