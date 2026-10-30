import { useMutation } from "@tanstack/react-query";

import {
  createJobScreeningIdealAnswer,
  deleteJobScreeningIdealAnswer,
  getJobScreeningIdealAnswersClient,
} from "@/lib/api/job-and-applications/job-screening-ideal-answers";
import {
  createJobScreeningQuestionOption,
  deleteJobScreeningQuestionOption,
  getJobScreeningQuestionOptionsClient,
} from "@/lib/api/job-and-applications/job-screening-question-options";
import {
  createJobScreeningQuestion,
  deleteJobScreeningQuestion,
  updateJobScreeningQuestion,
} from "@/lib/api/job-and-applications/job-screening-questions";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  ApiJobScreeningQuestionTypeOption,
  JobScreeningQuestion,
} from "@/lib/schemas/jobs-and-applications";
import { getApiMessage } from "@/lib/utils/common";
import {
  getJobScreeningIdealAnswerValues,
  getJobScreeningQuestionOptionValues,
  getJobScreeningQuestionPayload,
} from "@/lib/utils/jobs-and-applications";

interface JobScreeningQuestionSaveResult {
  success: boolean;
  message: string;
  jobScreeningQuestionId?: string;
}

interface SyncValuesOptions<T> {
  existing: T[];
  desired: string[];
  getValue: (record: T) => string;
  getId: (record: T) => string;
  create: (value: string) => Promise<ApiResponse<unknown>>;
  remove: (id: string) => Promise<ApiResponse>;
}

async function syncValues<T>({
  existing,
  desired,
  getValue,
  getId,
  create,
  remove,
}: SyncValuesOptions<T>) {
  const existingValues = existing.map(getValue);
  const responses = await Promise.all([
    ...existing
      .filter((record) => !desired.includes(getValue(record)))
      .map((record) => remove(getId(record))),
    ...desired
      .filter((value) => !existingValues.includes(value))
      .map((value) => create(value)),
  ]);
  return responses.find((response) => !response.success);
}

export function useJobScreeningQuestionMutations(
  jobId: string | undefined,
  typeOptions: ApiJobScreeningQuestionTypeOption[],
) {
  const saveQuestion = async (
    question: JobScreeningQuestion,
  ): Promise<JobScreeningQuestionSaveResult> => {
    if (!jobId) {
      return {
        success: false,
        message: "Save the job details before adding screening questions.",
      };
    }

    const payload = getJobScreeningQuestionPayload(question);
    const questionResponse = question.jobScreeningQuestionId
      ? await updateJobScreeningQuestion({
          jobScreeningQuestionId: question.jobScreeningQuestionId,
          jobScreeningQuestion: payload,
        })
      : await createJobScreeningQuestion({ ...payload, jobId });
    const jobScreeningQuestionId =
      questionResponse.data?.jobScreeningQuestionId;

    if (!questionResponse.success || !jobScreeningQuestionId) {
      return {
        success: false,
        message: getApiMessage(questionResponse) || DEFAULT_API_ERROR_MESSAGE,
      };
    }

    const isNewQuestion = !question.jobScreeningQuestionId;
    const [existingOptions, existingIdealAnswers] = isNewQuestion
      ? [[], []]
      : await Promise.all([
          getJobScreeningQuestionOptionsClient(jobScreeningQuestionId).then(
            (response) => response.data ?? [],
          ),
          getJobScreeningIdealAnswersClient(jobScreeningQuestionId).then(
            (response) => response.data ?? [],
          ),
        ]);

    const desiredOptions = getJobScreeningQuestionOptionValues(
      question,
      typeOptions,
    );
    const failedOptionResponse = await syncValues({
      existing: existingOptions,
      desired: desiredOptions.map((option) => option.value),
      getValue: (option) => option.value,
      getId: (option) => option.jobScreeningQuestionOptionId,
      create: (value) =>
        createJobScreeningQuestionOption({
          jobScreeningQuestionId,
          value,
          label:
            desiredOptions.find((option) => option.value === value)?.label ??
            value,
        }),
      remove: deleteJobScreeningQuestionOption,
    });
    const failedIdealAnswerResponse = await syncValues({
      existing: existingIdealAnswers,
      desired: getJobScreeningIdealAnswerValues(question, typeOptions),
      getValue: (idealAnswer) => idealAnswer.idealAnswer,
      getId: (idealAnswer) => idealAnswer.jobScreeningIdealAnswerId,
      create: (idealAnswer) =>
        createJobScreeningIdealAnswer({ jobScreeningQuestionId, idealAnswer }),
      remove: deleteJobScreeningIdealAnswer,
    });
    const failedResponse = failedOptionResponse ?? failedIdealAnswerResponse;

    return {
      success: !failedResponse,
      message: failedResponse
        ? `The question was saved, but its answers were not: ${getApiMessage(failedResponse)}`
        : getApiMessage(questionResponse),
      jobScreeningQuestionId,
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
