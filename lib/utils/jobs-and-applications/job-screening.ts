import { DateFormat } from "@/lib/constants";
import {
  JOB_SCREENING_NUMERIC_RANGE_SEPARATOR,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import type {
  ApiJobScreeningQuestionType,
  ApiJobScreeningQuestionTypeOption,
  JobScreeningQuestion,
} from "@/lib/schemas/jobs-and-applications";
import type {
  JobScreeningQuestionOptionValue,
  JobScreeningQuestionPayload,
} from "@/lib/types/api/job-screening-question";
import {
  JobScreeningQuestionInputTypeEnum,
  JobScreeningQuestionRecord,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";
import { safeDateFormat } from "@/lib/utils/common";

export function getJobScreeningIdealAnswerLabel(
  question: JobScreeningQuestion,
) {
  if (JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(question.responseType)) {
    return question.idealAnswers?.length
      ? question.idealAnswers.join(", ")
      : "-";
  }
  if (question.responseType === JobScreeningQuestionInputTypeEnum.NUMERIC) {
    if (question.isRange) {
      return `${question.minValue} – ${question.maxValue}`;
    }
    return typeof question.minValue === "number"
      ? `At least ${question.minValue}`
      : "-";
  }
  if (question.responseType === JobScreeningQuestionInputTypeEnum.DATE) {
    return question.idealAnswer
      ? `On or before ${safeDateFormat(question.idealAnswer, DateFormat.DATE)}`
      : "-";
  }
  return (
    JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
      (option) => option.value === question.idealAnswer,
    )?.label ?? "-"
  );
}

function getTypeOptionsFor(
  jobScreeningQuestionTypeId: string | null | undefined,
  typeOptions: ApiJobScreeningQuestionTypeOption[],
) {
  return typeOptions.filter(
    (option) =>
      option.jobScreeningQuestionTypeId === jobScreeningQuestionTypeId,
  );
}

function getIdealAnswerFields(
  responseType: JobScreeningQuestionInputTypeEnum,
  idealAnswers: string[],
  getOptionLabel: (value: string) => string,
): Partial<JobScreeningQuestion> {
  switch (responseType) {
    case JobScreeningQuestionInputTypeEnum.NUMERIC: {
      const [minValue, maxValue] = (idealAnswers[0] ?? "")
        .split(JOB_SCREENING_NUMERIC_RANGE_SEPARATOR)
        .map((value) => (value.trim() === "" ? null : Number(value)));
      const isRange = typeof maxValue === "number";
      return {
        isRange,
        minValue: minValue ?? null,
        maxValue: isRange ? maxValue : null,
      };
    }
    case JobScreeningQuestionInputTypeEnum.RADIO:
    case JobScreeningQuestionInputTypeEnum.CHECKBOX:
      return { idealAnswers: idealAnswers.map(getOptionLabel) };
    default:
      return { idealAnswer: idealAnswers[0] ?? null };
  }
}

export function getJobScreeningQuestionFromType(
  type: ApiJobScreeningQuestionType,
  typeOptions: ApiJobScreeningQuestionTypeOption[],
): JobScreeningQuestion {
  const responseType = type.inputType;
  const hasOptions = JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(responseType);

  return {
    jobScreeningQuestionTypeId: type.jobScreeningQuestionTypeId,
    question: type.questionTemplate,
    responseType,
    options: hasOptions
      ? getTypeOptionsFor(type.jobScreeningQuestionTypeId, typeOptions).map(
          (option) => option.label,
        )
      : null,
    idealAnswers: hasOptions ? [] : null,
    idealAnswer:
      responseType === JobScreeningQuestionInputTypeEnum.BOOLEAN
        ? JobScreeningYesNoAnswerEnum.YES
        : null,
    isRange:
      responseType === JobScreeningQuestionInputTypeEnum.NUMERIC ? false : null,
    minValue: null,
    maxValue: null,
    isEssential: false,
    isRequired: true,
  };
}

export function getJobScreeningQuestionFromRecord(
  { question, options, idealAnswers }: JobScreeningQuestionRecord,
  types: ApiJobScreeningQuestionType[],
  typeOptions: ApiJobScreeningQuestionTypeOption[],
): JobScreeningQuestion {
  const type = types.find(
    (type) =>
      type.jobScreeningQuestionTypeId === question.jobScreeningQuestionTypeId,
  );
  const responseType =
    question.questionInputType ??
    type?.inputType ??
    JobScreeningQuestionInputTypeEnum.BOOLEAN;
  const questionOptions = options.length
    ? options
    : getTypeOptionsFor(question.jobScreeningQuestionTypeId, typeOptions);
  const hasOptions = JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(responseType);

  return {
    jobScreeningQuestionId: question.jobScreeningQuestionId,
    jobScreeningQuestionTypeId: question.jobScreeningQuestionTypeId,
    question: question.question ?? type?.questionTemplate ?? "",
    responseType,
    options: hasOptions ? questionOptions.map((option) => option.label) : null,
    isEssential: question.dealBreaker,
    isRequired: question.isRequired,
    ...getIdealAnswerFields(
      responseType,
      idealAnswers.map(({ idealAnswer }) => idealAnswer),
      (value) =>
        questionOptions.find((option) => option.value === value)?.label ??
        value,
    ),
  };
}

export function getJobScreeningQuestionPayload(
  question: JobScreeningQuestion,
): JobScreeningQuestionPayload {
  return {
    jobScreeningQuestionTypeId:
      question.jobScreeningQuestionTypeId ?? undefined,
    question: question.question,
    questionInputType: question.responseType,
    dealBreaker: question.isEssential,
    isRequired: question.isRequired,
  };
}

export function getJobScreeningIdealAnswerValues(
  question: JobScreeningQuestion,
  typeOptions: ApiJobScreeningQuestionTypeOption[],
): string[] {
  switch (question.responseType) {
    case JobScreeningQuestionInputTypeEnum.NUMERIC:
      if (typeof question.minValue !== "number") return [];
      return [
        question.isRange && typeof question.maxValue === "number"
          ? `${question.minValue}${JOB_SCREENING_NUMERIC_RANGE_SEPARATOR}${question.maxValue}`
          : String(question.minValue),
      ];
    case JobScreeningQuestionInputTypeEnum.RADIO:
    case JobScreeningQuestionInputTypeEnum.CHECKBOX: {
      const questionTypeOptions = getTypeOptionsFor(
        question.jobScreeningQuestionTypeId,
        typeOptions,
      );
      return (question.idealAnswers ?? []).map(
        (label) =>
          questionTypeOptions.find((option) => option.label === label)?.value ??
          label.trim(),
      );
    }
    default:
      return question.idealAnswer ? [question.idealAnswer] : [];
  }
}

export function getJobScreeningQuestionOptionValues(
  question: JobScreeningQuestion,
  typeOptions: ApiJobScreeningQuestionTypeOption[],
): JobScreeningQuestionOptionValue[] {
  if (!JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(question.responseType)) {
    return [];
  }
  const questionTypeOptions = getTypeOptionsFor(
    question.jobScreeningQuestionTypeId,
    typeOptions,
  );
  return (question.options ?? []).map((option) => {
    const label = option.trim();
    const typeOption = questionTypeOptions.find(
      (typeOption) => typeOption.label === label,
    );
    return { value: typeOption?.value ?? label, label };
  });
}
