import { useMutation } from "@tanstack/react-query";

import {
  createJobScreeningQuestion,
  deleteJobScreeningQuestion,
  updateJobScreeningQuestion,
} from "@/lib/api/job-and-applications/job-screening-questions";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";
import { getApiMessage } from "@/lib/utils/common";
import { getJobScreeningQuestionFromApi } from "@/lib/utils/jobs-and-applications";

interface JobScreeningQuestionSaveResult {
  message: string;
  savedQuestion?: JobScreeningQuestion;
}

export function useJobScreeningQuestionMutations(jobId: string | undefined) {
  const saveQuestion = async ({
    jobScreeningQuestionId,
    ...jobScreeningQuestion
  }: JobScreeningQuestion): Promise<JobScreeningQuestionSaveResult> => {
    if (!jobId) {
      return {
        message: "Save the job details before adding screening questions.",
      };
    }

    const response = jobScreeningQuestionId
      ? await updateJobScreeningQuestion({
          jobScreeningQuestionId,
          jobScreeningQuestion,
        })
      : await createJobScreeningQuestion({ ...jobScreeningQuestion, jobId });

    return {
      message: getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE,
      savedQuestion:
        response.success && response.data
          ? getJobScreeningQuestionFromApi(response.data)
          : undefined,
    };
  };

  const { mutateAsync: saveQuestionMutation, isPending: isSaving } =
    useMutation({ mutationFn: saveQuestion });

  const { mutateAsync: deleteQuestionMutation, isPending: isDeleting } =
    useMutation({ mutationFn: deleteJobScreeningQuestion });

  return {
    saveQuestion: saveQuestionMutation,
    deleteQuestion: deleteQuestionMutation,
    isSaving,
    isDeleting,
  };
}
