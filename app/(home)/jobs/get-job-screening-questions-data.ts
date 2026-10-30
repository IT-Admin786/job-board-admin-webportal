import { getJobScreeningIdealAnswers } from "@/lib/api/job-and-applications/job-screening-ideal-answers";
import { getJobScreeningQuestionOptions } from "@/lib/api/job-and-applications/job-screening-question-options";
import { getJobScreeningQuestionTypeOptions } from "@/lib/api/job-and-applications/job-screening-question-type-options";
import { getJobScreeningQuestionTypes } from "@/lib/api/job-and-applications/job-screening-question-types";
import { getJobScreeningQuestions } from "@/lib/api/job-and-applications/job-screening-questions";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import { ApiJobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";
import { StatusEnum } from "@/lib/types";
import {
  JobScreeningQuestionRecord,
  JobScreeningQuestionsData,
} from "@/lib/types/jobs-and-applications";
import { getApiMessage } from "@/lib/utils/common";
import { getJobScreeningQuestionFromRecord } from "@/lib/utils/jobs-and-applications";

async function getJobScreeningQuestionRecord(
  question: ApiJobScreeningQuestion,
) {
  const [optionsResponse, idealAnswersResponse] = await Promise.all([
    getJobScreeningQuestionOptions(question.jobScreeningQuestionId),
    getJobScreeningIdealAnswers(question.jobScreeningQuestionId),
  ]);
  const record: JobScreeningQuestionRecord = {
    question,
    options: optionsResponse.data ?? [],
    idealAnswers: idealAnswersResponse.data ?? [],
  };
  const failedResponse = [optionsResponse, idealAnswersResponse].find(
    (response) => !response.success,
  );

  return { record, failedResponse };
}

async function getJobScreeningQuestionRecords(jobId?: string) {
  if (!jobId) return { records: [] };

  const questionsResponse = await getJobScreeningQuestions(jobId);
  if (!questionsResponse.success) {
    return { records: [], failedResponse: questionsResponse };
  }

  const results = await Promise.all(
    (questionsResponse.data ?? []).map(getJobScreeningQuestionRecord),
  );

  return {
    records: results.map(({ record }) => record),
    failedResponse: results.find(({ failedResponse }) => failedResponse)
      ?.failedResponse,
  };
}

export async function getJobScreeningQuestionsData(
  jobId?: string,
): Promise<JobScreeningQuestionsData> {
  const [typesResponse, typeOptionsResponse, { records, failedResponse }] =
    await Promise.all([
      getJobScreeningQuestionTypes({
        status: StatusEnum.ACTIVE,
        limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
      }),
      getJobScreeningQuestionTypeOptions({
        status: StatusEnum.ACTIVE,
        limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
      }),
      getJobScreeningQuestionRecords(jobId),
    ]);
  const types = typesResponse.data ?? [];
  const typeOptions = typeOptionsResponse.data ?? [];
  const errorResponse = [
    typesResponse,
    typeOptionsResponse,
    failedResponse,
  ].find((response) => response && !response.success);

  return {
    types,
    typeOptions,
    questions: records.map((record) =>
      getJobScreeningQuestionFromRecord(record, types, typeOptions),
    ),
    error: errorResponse ? getApiMessage(errorResponse) : undefined,
  };
}
