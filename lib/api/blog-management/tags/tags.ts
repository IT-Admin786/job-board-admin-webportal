"use server";

import { Tag, tagApiDataSchema } from "@/lib/schemas/blogs";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getTags(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<Tag[]>> {
  try {
    const response = await serverApi({
      path: "/tags",
      query,
    });

    return {
      ...response,
      data: response?.data ? tagApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
