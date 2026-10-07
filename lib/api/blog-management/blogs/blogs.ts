"use server";

import { ApiBlog, blogApiDataSchema, blogApiSchema } from "@/lib/schemas/blogs";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getBlogs(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiBlog[]>> {
  try {
    const response = await serverApi({ path: "/blogs", query });
    return {
      ...response,
      data: response?.data ? blogApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getBlogById(
  blogId: string,
): Promise<ApiResponse<ApiBlog>> {
  try {
    const response = await serverApi({ path: `/blogs/${blogId}` });

    return {
      ...response,
      data: response?.data ? blogApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
