import {
  ApiJobApplication,
  jobApplicationApiSchema,
} from "@/lib/schemas/jobs-and-applications";
import { RequestMethod } from "@/lib/types/api";
import { JobApplicationStatusUpdatePayload } from "@/lib/types/api/job-application";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function updateJobApplicationStatus(
  payload: JobApplicationStatusUpdatePayload,
): Promise<ApiResponse<ApiJobApplication>> {
  try {
    const response = await api<
      JobApplicationStatusUpdatePayload["jobApplication"]
    >({
      path: `/job-applications/${payload.jobApplicationId}/status`,
      method: RequestMethod.PATCH,
      body: payload.jobApplication,
    });

    return {
      ...response,
      data: response?.data
        ? jobApplicationApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
