import {
  ApiJobProfile,
  jobProfileApiDataSchema,
  jobProfileApiSchema,
  JobProfileData,
  JobProfileFormValues,
} from "@/lib/schemas/jobs-and-applications/job-profile";
import { RequestMethod } from "@/lib/types/api";
import { JobProfilePutPayload } from "@/lib/types/api/job-profile";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getJobProfilesClient(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobProfileData>> {
  try {
    const response = await api({
      path: "/job-profiles",
      query,
    });

    return {
      ...response,
      data: response.data ? jobProfileApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getJobProfileByIdClient(
  jobProfileId: string,
): Promise<ApiResponse<ApiJobProfile>> {
  try {
    const response = await api<ApiJobProfile>({
      path: `/job-profiles/${jobProfileId}`,
    });

    return {
      ...response,
      data: response.data
        ? jobProfileApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJobProfile(
  payload: JobProfileFormValues,
): Promise<ApiResponse<JobProfileFormValues>> {
  try {
    return await api<JobProfileFormValues>({
      path: "/job-profiles",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJobProfile(
  payload: JobProfilePutPayload,
): Promise<ApiResponse<JobProfileFormValues>> {
  try {
    return await api<Partial<JobProfileFormValues>>({
      path: `/job-profiles/${payload.jobProfileId}`,
      method: RequestMethod.PUT,
      body: payload.jobProfile,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobProfile(
  jobProfile: ApiJobProfile,
): Promise<ApiResponse<ApiJobProfile>> {
  try {
    return await api<ApiJobProfile>({
      path: `/job-profiles/${jobProfile.jobProfileId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateJobProfile(
  jobProfileId: string,
): Promise<ApiResponse<ApiJobProfile>> {
  try {
    return await api<ApiJobProfile>({
      path: `/job-profiles/${jobProfileId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateJobProfile(
  jobProfileId: string,
): Promise<ApiResponse<ApiJobProfile>> {
  try {
    return await api<ApiJobProfile>({
      path: `/job-profiles/${jobProfileId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
