import { ApiJob, Job, JobDetails } from "@/lib/schemas/jobs-and-applications";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function deleteJob(job: ApiJob): Promise<ApiResponse> {
  try {
    const response = await api({
      path: `/admin/jobs/${job.jobId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateJob(
  jobId: string,
  job: Partial<Job>,
): Promise<ApiResponse<ApiJob>> {
  try {
    const response = await api<Partial<Job>>({
      path: `/admin/jobs/${jobId}`,
      method: RequestMethod.PUT,
      body: job,
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createJob(job: JobDetails): Promise<ApiResponse<ApiJob>> {
  try {
    const response = await api<JobDetails>({
      path: "/admin/jobs",
      method: RequestMethod.POST,
      body: job,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
