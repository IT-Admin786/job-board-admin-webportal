import { DateFormat } from "@/lib/constants";
import {
  JOB_SCREENING_NUMERIC_RANGE_SEPARATOR,
  JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import type {
  ApiJobScreeningQuestionType,
  ApiJobScreeningQuestionTypeOption,
  JobScreeningQuestion,
} from "@/lib/schemas/jobs-and-applications";
import type { JobScreeningQuestionPayload } from "@/lib/types/api/job-screening-question";
import {
  JobScreeningQuestionInputTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";
import { safeDateFormat } from "@/lib/utils/common";

export function getJobScreeningIdealAnswerLabel({
  questionInputType,
  options,
  idealAnswers,
}: JobScreeningQuestion) {
  const idealAnswer = idealAnswers?.[0]?.idealAnswer;
  if (!idealAnswer) return "-";

  switch (questionInputType) {
    case JobScreeningQuestionInputTypeEnum.RADIO:
    case JobScreeningQuestionInputTypeEnum.CHECKBOX:
      return (
        options
          ?.filter((option) =>
            idealAnswers.some((answer) => answer.idealAnswer === option.value),
          )
          .map((option) => option.label)
          .join(", ") || "-"
      );
    case JobScreeningQuestionInputTypeEnum.NUMERIC: {
      const [minValue, maxValue] = idealAnswer.split(
        JOB_SCREENING_NUMERIC_RANGE_SEPARATOR,
      );
      return maxValue ? `${minValue} – ${maxValue}` : `At least ${minValue}`;
    }
    case JobScreeningQuestionInputTypeEnum.DATE:
      return `On or before ${safeDateFormat(idealAnswer, DateFormat.DATE)}`;
    default:
      return (
        JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
          (option) => option.value === idealAnswer,
        )?.label ?? "-"
      );
  }
}

export function getJobScreeningQuestionFromType(
  type: ApiJobScreeningQuestionType,
  typeOptions: ApiJobScreeningQuestionTypeOption[],
): JobScreeningQuestion {
  return {
    jobScreeningQuestionTypeId: type.jobScreeningQuestionTypeId,
    question: type.questionTemplate,
    questionInputType: type.inputType,
    options: typeOptions.filter(
      (option) =>
        option.jobScreeningQuestionTypeId === type.jobScreeningQuestionTypeId,
    ),
    idealAnswers:
      type.inputType === JobScreeningQuestionInputTypeEnum.BOOLEAN
        ? [{ idealAnswer: JobScreeningYesNoAnswerEnum.YES }]
        : [],
    dealBreaker: false,
    isRequired: true,
  };
}

export function getJobScreeningQuestionPayload({
  jobScreeningQuestionTypeId,
  question,
  questionInputType,
  dealBreaker,
  isRequired,
}: JobScreeningQuestion): JobScreeningQuestionPayload {
  return {
    jobScreeningQuestionTypeId: jobScreeningQuestionTypeId ?? undefined,
    question,
    questionInputType,
    dealBreaker,
    isRequired,
  };
}
