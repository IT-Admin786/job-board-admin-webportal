import { useMutation } from "@tanstack/react-query";

import {
  createJobScreeningIdealAnswer,
  deleteJobScreeningIdealAnswer,
} from "@/lib/api/job-and-applications/job-screening-ideal-answers";
import {
  createJobScreeningQuestionOption,
  deleteJobScreeningQuestionOption,
} from "@/lib/api/job-and-applications/job-screening-question-options";
import {
  createJobScreeningQuestion,
  deleteJobScreeningQuestion,
  updateJobScreeningQuestion,
} from "@/lib/api/job-and-applications/job-screening-questions";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";
import { getApiMessage } from "@/lib/utils/common";
import { getJobScreeningQuestionPayload } from "@/lib/utils/jobs-and-applications";

interface SaveJobScreeningQuestionVariables {
  question: JobScreeningQuestion;
  savedQuestion?: JobScreeningQuestion;
}

interface JobScreeningQuestionSaveResult {
  success: boolean;
  message: string;
  savedQuestion?: JobScreeningQuestion;
}

interface SyncRecordsOptions<T> {
  existing: T[];
  desired: T[];
  getKey: (record: T) => string;
  getId: (record: T) => string | null | undefined;
  create: (record: T) => Promise<ApiResponse<T>>;
  remove: (id: string) => Promise<ApiResponse>;
}

async function syncRecords<T>({
  existing,
  desired,
  getKey,
  getId,
  create,
  remove,
}: SyncRecordsOptions<T>) {
  const desiredKeys = desired.map(getKey);
  const existingKeys = existing.map(getKey);
  const removeIds = existing
    .filter((record) => !desiredKeys.includes(getKey(record)))
    .map(getId)
    .filter((id) => typeof id === "string");
  const [removeResponses, createResponses] = await Promise.all([
    Promise.all(removeIds.map(remove)),
    Promise.all(
      desired
        .filter((record) => !existingKeys.includes(getKey(record)))
        .map(create),
    ),
  ]);

  return {
    records: [
      ...existing.filter((record) => desiredKeys.includes(getKey(record))),
      ...createResponses.flatMap((response) =>
        response.data ? [response.data] : [],
      ),
    ],
    failedResponse: [...removeResponses, ...createResponses].find(
      (response) => !response.success,
    ),
  };
}

export function useJobScreeningQuestionMutations(jobId: string | undefined) {
  const saveQuestion = async ({
    question,
    savedQuestion,
  }: SaveJobScreeningQuestionVariables): Promise<JobScreeningQuestionSaveResult> => {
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

    const existingQuestion = savedQuestion?.jobScreeningQuestionId
      ? savedQuestion
      : undefined;
    const [optionsResult, idealAnswersResult] = await Promise.all([
      syncRecords({
        existing: existingQuestion?.options ?? [],
        desired: question.options ?? [],
        getKey: (option) => option.value,
        getId: (option) => option.jobScreeningQuestionOptionId,
        create: ({ value, label }) =>
          createJobScreeningQuestionOption({
            jobScreeningQuestionId,
            value,
            label,
          }),
        remove: deleteJobScreeningQuestionOption,
      }),
      syncRecords({
        existing: existingQuestion?.idealAnswers ?? [],
        desired: question.idealAnswers ?? [],
        getKey: (idealAnswer) => idealAnswer.idealAnswer,
        getId: (idealAnswer) => idealAnswer.jobScreeningIdealAnswerId,
        create: ({ idealAnswer }) =>
          createJobScreeningIdealAnswer({
            jobScreeningQuestionId,
            idealAnswer,
          }),
        remove: deleteJobScreeningIdealAnswer,
      }),
    ]);
    const failedResponse =
      optionsResult.failedResponse ?? idealAnswersResult.failedResponse;

    return {
      success: !failedResponse,
      message: failedResponse
        ? `The question was saved, but its answers were not: ${getApiMessage(failedResponse)}`
        : getApiMessage(questionResponse),
      savedQuestion: {
        ...question,
        jobScreeningQuestionId,
        options: optionsResult.records,
        idealAnswers: idealAnswersResult.records,
      },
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
