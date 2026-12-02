"use server";

import {
  ApiJobProfile,
  jobProfileApiDataSchema,
  jobProfileApiSchema,
  JobProfileData,
} from "@/lib/schemas/jobs-and-applications/job-profile";
import { debugLog } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getJobProfiles(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<JobProfileData>> {
  try {
    const response = await serverApi({
      path: "/job-profiles",
      query,
    });

    return {
      ...response,
      data: response.data ? jobProfileApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    debugLog.info("error", e);
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}

export async function getJobProfileById(
  jobProfileId: string,
): Promise<ApiResponse<ApiJobProfile | null>> {
  try {
    const response = await serverApi({
      path: `/job-profiles/${jobProfileId}`,
    });

    return {
      ...response,
      data: response.data ? jobProfileApiSchema.parse(response.data) : null,
    };
  } catch (e) {
    debugLog.info("error", e);
    return {
      success: false,
      message: "Something went wrong",
      data: null,
    };
  }
}
