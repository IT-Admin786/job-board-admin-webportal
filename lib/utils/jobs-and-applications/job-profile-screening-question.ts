import { JOB_SCREENING_OPTION_RESPONSE_TYPES } from "@/lib/constants/jobs-and-applications";
import {
  ApiJobProfileScreeningQuestion,
  JobProfileScreeningQuestionFormValues,
} from "@/lib/schemas/jobs-and-applications";
import { JobProfileScreeningQuestionPayload } from "@/lib/types/api/job-profile-screening-question";
import {
  JobScreeningQuestionInputTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";

interface ScreeningQuestionFields {
  screeningQuestionId: string;
  question: string;
  inputType: JobScreeningQuestionInputTypeEnum;
  options: { value: string; label: string }[];
}

function toScreeningQuestionFields({
  screeningQuestionId,
  question,
  inputType,
  options,
}: ScreeningQuestionFields) {
  return {
    screeningQuestionId,
    question,
    questionInputType: inputType,
    options: options.map(({ value, label }) => ({ value, label })),
  };
}

export function getJobProfileScreeningQuestionFromScreeningQuestion(
  screeningQuestion: ScreeningQuestionFields,
): JobProfileScreeningQuestionFormValues {
  return {
    ...toScreeningQuestionFields(screeningQuestion),
    idealAnswers:
      screeningQuestion.inputType === JobScreeningQuestionInputTypeEnum.BOOLEAN
        ? [{ idealAnswer: JobScreeningYesNoAnswerEnum.YES }]
        : [],
    isRange: false,
    minValue: null,
    maxValue: null,
    dealBreaker: false,
    isRequired: true,
  };
}

export function toJobProfileScreeningQuestionFormValues({
  jobProfileScreeningQuestionId,
  screeningQuestion,
  idealAnswers,
  minValue,
  maxValue,
  dealBreaker,
  isRequired,
}: ApiJobProfileScreeningQuestion): JobProfileScreeningQuestionFormValues {
  const screeningQuestionFields = toScreeningQuestionFields(screeningQuestion);
  const optionValues = new Set(
    screeningQuestionFields.options.map(({ value }) => value),
  );
  const hasOptions = JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
    screeningQuestionFields.questionInputType,
  );

  return {
    ...screeningQuestionFields,
    jobProfileScreeningQuestionId,
    idealAnswers: idealAnswers
      .filter(({ idealAnswer }) => !hasOptions || optionValues.has(idealAnswer))
      .map(({ idealAnswer }) => ({ idealAnswer })),
    isRange: typeof minValue === "number" || typeof maxValue === "number",
    minValue: minValue ?? null,
    maxValue: maxValue ?? null,
    dealBreaker,
    isRequired,
  };
}

export function toJobProfileScreeningQuestionPayload(
  jobProfileId: string,
  {
    screeningQuestionId,
    questionInputType,
    idealAnswers,
    isRange,
    minValue,
    maxValue,
    dealBreaker,
  }: JobProfileScreeningQuestionFormValues,
): JobProfileScreeningQuestionPayload {
  const isNumeric =
    questionInputType === JobScreeningQuestionInputTypeEnum.NUMERIC;
  const isNumericRange = isNumeric && isRange;

  return {
    jobProfileId,
    screeningQuestionId,
    dealBreaker,
    isRequired: true,
    idealAnswers: isNumericRange
      ? []
      : idealAnswers.map(({ idealAnswer }) => idealAnswer),
    ...(isNumeric && {
      minValue: isNumericRange ? minValue : null,
      maxValue: isNumericRange ? maxValue : null,
    }),
  };
}
