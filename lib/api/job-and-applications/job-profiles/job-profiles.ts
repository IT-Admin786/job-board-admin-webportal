"use server";

import {
  jobProfileApiDataSchema,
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
