import { ApiJobScreeningIdealAnswer } from "@/lib/schemas/jobs-and-applications";
import { RequestMethod } from "@/lib/types/api";
import { JobScreeningIdealAnswerPayload } from "@/lib/types/api/job-screening-question";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createJobScreeningIdealAnswer(
  payload: JobScreeningIdealAnswerPayload,
): Promise<ApiResponse<ApiJobScreeningIdealAnswer>> {
  try {
    return await api<JobScreeningIdealAnswerPayload>({
      path: "/job-screening-ideal-answers",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteJobScreeningIdealAnswer(
  jobScreeningIdealAnswerId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/job-screening-ideal-answers/${jobScreeningIdealAnswerId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
