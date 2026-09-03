import {
  ApiJobCategory,
  jobCategoryApiDataSchema,
  JobCategoryData,
  JobCategoryFormValues,
} from "@/lib/schemas/master-management/job-category/job-category-schema";
import { RequestMethod } from "@/lib/types/api";
import {
  GetJobCategoriesParams,
  JobCategoryPutPayload,
} from "@/lib/types/api/job-category";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getJobCategoriesClient(
  query: GetJobCategoriesParams,
): Promise<ApiPaginationResponse<JobCategoryData>> {
  try {
    const response = await api({
      path: "/admin/job-categories",
      query,
    });

    return {
      ...response,
      data: response.data ? jobCategoryApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobCategory(
  payload: JobCategoryFormValues,
): Promise<ApiResponse<JobCategoryFormValues>> {
  try {
    return await api<JobCategoryFormValues>({
      path: "/admin/job-categories",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getJobCategoryById(
  jobCategoryId: string,
): Promise<ApiResponse<ApiJobCategory>> {
  try {
    const response = await api<ApiJobCategory>({
      path: `/admin/job-categories/${jobCategoryId}`,
      method: RequestMethod.GET,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobCategory(
  payload: JobCategoryPutPayload,
): Promise<ApiResponse<JobCategoryFormValues>> {
  try {
    const response = await api<Partial<JobCategoryFormValues>>({
      path: `/admin/job-categories/${payload.jobCategoryId}`,
      method: RequestMethod.PUT,
      body: payload.jobCategory,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobCategory(
  jobCategory: ApiJobCategory,
): Promise<ApiResponse<ApiJobCategory>> {
  try {
    const response = await api<ApiJobCategory>({
      path: `/admin/job-categories/${jobCategory.jobCategoryId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateJobCategory(
  jobCategoryId: string,
): Promise<ApiResponse<ApiJobCategory>> {
  try {
    const response = await api<ApiJobCategory>({
      path: `/admin/job-categories/${jobCategoryId}/activate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateJobCategory(
  jobCategoryId: string,
): Promise<ApiResponse<ApiJobCategory>> {
  try {
    const response = await api<ApiJobCategory>({
      path: `/admin/job-categories/${jobCategoryId}/deactivate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreJobCategory(
  jobCategoryId: string,
): Promise<ApiResponse<ApiJobCategory>> {
  try {
    const response = await api<ApiJobCategory>({
      path: `/admin/job-categories/${jobCategoryId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
