import {
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import type {
  JobScreeningAnswer,
  JobScreeningQuestion,
  JobScreeningSimulationResult,
} from "@/lib/schemas/jobs-and-applications";
import { JobScreeningResponseTypeEnum } from "@/lib/types/jobs-and-applications";

export function getJobScreeningIdealAnswerLabel(
  question: JobScreeningQuestion,
) {
  if (JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(question.responseType)) {
    return question.idealAnswers?.length
      ? question.idealAnswers.join(", ")
      : "-";
  }
  if (question.responseType === JobScreeningResponseTypeEnum.NUMERIC) {
    if (question.isRange) {
      return `${question.minValue} – ${question.maxValue}`;
    }
    return typeof question.minValue === "number"
      ? `At least ${question.minValue}`
      : "-";
  }
  return (
    JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
      (option) => option.value === question.idealAnswer,
    )?.label ?? "-"
  );
}

export function getJobScreeningAnswerLabel(
  question: JobScreeningQuestion,
  answer: JobScreeningAnswer,
) {
  if (Array.isArray(answer)) {
    return answer.length ? answer.join(", ") : "-";
  }
  if (question.responseType === JobScreeningResponseTypeEnum.YES_NO) {
    return (
      JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
        (option) => option.value === answer,
      )?.label ?? "-"
    );
  }
  return answer || "-";
}

export function isJobScreeningAnswerMatch(
  question: JobScreeningQuestion,
  answer: JobScreeningAnswer,
) {
  const idealAnswers = question.idealAnswers ?? [];

  switch (question.responseType) {
    case JobScreeningResponseTypeEnum.YES_NO:
      return !question.idealAnswer || answer === question.idealAnswer;

    case JobScreeningResponseTypeEnum.NUMERIC: {
      if (typeof answer !== "string" || !answer.trim()) return false;
      const value = Number(answer);
      if (Number.isNaN(value)) return false;
      const meetsMinimum =
        typeof question.minValue !== "number" || value >= question.minValue;
      const meetsMaximum =
        !question.isRange ||
        typeof question.maxValue !== "number" ||
        value <= question.maxValue;
      return meetsMinimum && meetsMaximum;
    }

    case JobScreeningResponseTypeEnum.RADIO:
      return (
        typeof answer === "string" &&
        Boolean(answer) &&
        (idealAnswers.length === 0 || idealAnswers.includes(answer))
      );

    case JobScreeningResponseTypeEnum.CHECKBOX:
      return (
        Array.isArray(answer) &&
        answer.length > 0 &&
        (idealAnswers.length === 0 ||
          answer.some((selected) => idealAnswers.includes(selected)))
      );

    default:
      return false;
  }
}

export function getJobScreeningSimulationResult(
  questions: JobScreeningQuestion[],
  answers: JobScreeningAnswer[],
): JobScreeningSimulationResult {
  const results = questions.map((question, index) => ({
    question,
    answer: answers[index],
    isMatch: isJobScreeningAnswerMatch(question, answers[index]),
  }));
  const matchedCount = results.filter(({ isMatch }) => isMatch).length;
  const totalCount = results.length;

  return {
    results,
    matchedCount,
    totalCount,
    score: totalCount ? Math.round((matchedCount / totalCount) * 100) : 0,
    isShortlisted: results.every(
      ({ question, isMatch }) => !question.isEssential || isMatch,
    ),
  };
}
