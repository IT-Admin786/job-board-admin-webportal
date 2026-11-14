import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";
import {
  ApiJobScreeningQuestionTemplate,
  JobScreeningQuestionTemplateFormValues,
} from "@/lib/schemas/template-management/job-screening-question-template";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";
import { getJobScreeningIdealAnswerLabel } from "@/lib/utils/jobs-and-applications";

export function getJobScreeningQuestionTemplateIdealAnswerLabel(
  template: JobScreeningQuestion,
) {
  if (
    template.questionInputType === JobScreeningQuestionInputTypeEnum.NUMERIC
  ) {
    return template.idealAnswers?.[0]?.idealAnswer ?? "-";
  }

  return getJobScreeningIdealAnswerLabel(template);
}

export function toJobScreeningQuestionTemplateFormValues({
  jobProfileId,
  jobScreeningQuestionTypeId,
  question,
  questionInputType,
  dealBreaker,
  isRequired,
  options,
  idealAnswers,
}: ApiJobScreeningQuestionTemplate): JobScreeningQuestionTemplateFormValues {
  return {
    jobProfileId,
    jobScreeningQuestionTypeId,
    question,
    questionInputType,
    dealBreaker,
    isRequired,
    options: options.map(({ value, label }) => ({ value, label })),
    idealAnswers: idealAnswers.map(({ idealAnswer }) => ({ idealAnswer })),
    minValue: null,
    maxValue: null,
  };
}
