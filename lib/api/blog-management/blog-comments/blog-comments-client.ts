import { BlogComment } from "@/lib/schemas/blogs";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function approveBlogComment(
  blogComment: BlogComment,
): Promise<ApiResponse<BlogComment>> {
  try {
    return await api({
      path: `/blogs/${blogComment.blogId}/comments/${blogComment.blogCommentId}/approve`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function rejectBlogComment(
  blogComment: BlogComment,
): Promise<ApiResponse<BlogComment>> {
  try {
    return await api({
      path: `/blogs/${blogComment.blogId}/comments/${blogComment.blogCommentId}/reject`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteBlogComment(
  blogComment: BlogComment,
): Promise<ApiResponse<BlogComment>> {
  try {
    return await api({
      path: `/blogs/${blogComment.blogId}/comments/${blogComment.blogCommentId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
