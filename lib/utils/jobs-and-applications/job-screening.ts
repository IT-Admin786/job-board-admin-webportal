import { DateFormat } from "@/lib/constants";
import { JOB_SCREENING_YES_NO_ANSWER_OPTIONS } from "@/lib/constants/jobs-and-applications";
import type {
  ApiJobScreeningQuestionType,
  ApiJobScreeningQuestionTypeOption,
  JobScreeningQuestion,
} from "@/lib/schemas/jobs-and-applications";
import {
  JobScreeningQuestionInputTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";
import { safeDateFormat } from "@/lib/utils/common";

const BOOLEAN_TO_YES_NO_ANSWER: Record<string, JobScreeningYesNoAnswerEnum> = {
  true: JobScreeningYesNoAnswerEnum.YES,
  false: JobScreeningYesNoAnswerEnum.NO,
};

export function getJobScreeningYesNoAnswerLabel(answer: string) {
  const normalizedAnswer = answer.trim().toLowerCase();
  const yesNoAnswer =
    BOOLEAN_TO_YES_NO_ANSWER[normalizedAnswer] ?? normalizedAnswer;

  return JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
    (option) => option.value === yesNoAnswer,
  )?.label;
}

export function getJobScreeningIdealAnswerLabel({
  questionInputType,
  options,
  idealAnswers,
  minValue,
  maxValue,
}: JobScreeningQuestion) {
  if (questionInputType === JobScreeningQuestionInputTypeEnum.NUMERIC) {
    if (typeof minValue !== "number") return "-";
    return typeof maxValue === "number"
      ? `${minValue} – ${maxValue}`
      : `At least ${minValue}`;
  }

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
    case JobScreeningQuestionInputTypeEnum.DATE:
      return `On or before ${safeDateFormat(idealAnswer, DateFormat.DATE)}`;
    default:
      return getJobScreeningYesNoAnswerLabel(idealAnswer) ?? "-";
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
    minValue: null,
    maxValue: null,
    dealBreaker: false,
    isRequired: true,
  };
}
