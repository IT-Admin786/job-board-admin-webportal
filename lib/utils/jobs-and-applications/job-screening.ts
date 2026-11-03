import { DateFormat } from "@/lib/constants";
import { JOB_SCREENING_YES_NO_ANSWER_OPTIONS } from "@/lib/constants/jobs-and-applications";
import type {
  ApiJobScreeningQuestion,
  ApiJobScreeningQuestionType,
  ApiJobScreeningQuestionTypeOption,
  JobScreeningQuestion,
} from "@/lib/schemas/jobs-and-applications";
import {
  JobScreeningQuestionInputTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";
import { safeDateFormat } from "@/lib/utils/common";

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
    minValue: null,
    maxValue: null,
    dealBreaker: false,
    isRequired: true,
  };
}

export function getJobScreeningQuestionFromApi({
  jobScreeningQuestionId,
  jobScreeningQuestionTypeId,
  question,
  questionInputType,
  dealBreaker,
  isRequired,
  options,
  idealAnswers,
  minValue,
  maxValue,
}: ApiJobScreeningQuestion): JobScreeningQuestion {
  const rangeIdealAnswer = idealAnswers?.find(
    (answer) =>
      typeof answer.minValue === "number" ||
      typeof answer.maxValue === "number",
  );

  return {
    jobScreeningQuestionId,
    jobScreeningQuestionTypeId,
    question,
    questionInputType,
    dealBreaker,
    isRequired,
    options,
    idealAnswers: idealAnswers?.flatMap(
      ({ jobScreeningIdealAnswerId, idealAnswer }) =>
        idealAnswer ? [{ jobScreeningIdealAnswerId, idealAnswer }] : [],
    ),
    minValue: rangeIdealAnswer?.minValue ?? minValue ?? null,
    maxValue: rangeIdealAnswer?.maxValue ?? maxValue ?? null,
  };
}
