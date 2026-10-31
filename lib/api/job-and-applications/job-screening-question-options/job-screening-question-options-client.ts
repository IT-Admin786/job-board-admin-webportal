import { ApiJobScreeningQuestionOption } from "@/lib/schemas/jobs-and-applications";
import { RequestMethod } from "@/lib/types/api";
import { JobScreeningQuestionOptionPayload } from "@/lib/types/api/job-screening-question";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createJobScreeningQuestionOption(
  payload: JobScreeningQuestionOptionPayload,
): Promise<ApiResponse<ApiJobScreeningQuestionOption>> {
  try {
    return await api<JobScreeningQuestionOptionPayload>({
      path: "/job-screening-question-options",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningQuestionOption(
  jobScreeningQuestionOptionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-question-options/${jobScreeningQuestionOptionId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
