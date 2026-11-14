import {
  createJobScreeningQuestionOptionTemplate,
  createJobScreeningQuestionTemplate,
  createJobScreeningTemplateIdealAnswer,
  deleteJobScreeningQuestionOptionTemplate,
  deleteJobScreeningTemplateIdealAnswer,
  updateJobScreeningQuestionOptionTemplate,
  updateJobScreeningQuestionTemplate,
} from "@/lib/api/template-management/job-screening-question-templates";
import {
  ApiJobScreeningQuestionTemplate,
  JobScreeningQuestionTemplateFormValues,
} from "@/lib/schemas/template-management/job-screening-question-template";
import { getApiMessage } from "@/lib/utils";

interface JobScreeningQuestionTemplateSaveResult {
  success: boolean;
  message: string;
  jobScreeningQuestionTemplateId?: string;
}

async function getFirstFailure(requests: Promise<ApiResponse>[]) {
  const responses = await Promise.all(requests);
  return responses.find((response) => !response.success);
}

export async function saveJobScreeningQuestionTemplate(
  {
    jobProfileId,
    jobScreeningQuestionTypeId,
    question,
    questionInputType,
    dealBreaker,
    isRequired,
    options,
    idealAnswers,
  }: JobScreeningQuestionTemplateFormValues,
  savedTemplate?: ApiJobScreeningQuestionTemplate,
): Promise<JobScreeningQuestionTemplateSaveResult> {
  const formOptions = options ?? [];
  const formIdealAnswers = (idealAnswers ?? []).map(
    ({ idealAnswer }) => idealAnswer,
  );
  const savedOptions = savedTemplate?.options ?? [];
  const savedIdealAnswers = savedTemplate?.idealAnswers ?? [];
  const templatePayload = {
    question,
    questionInputType,
    dealBreaker,
    isRequired,
    jobScreeningQuestionTypeId: jobScreeningQuestionTypeId ?? undefined,
  };

  let jobScreeningQuestionTemplateId =
    savedTemplate?.jobScreeningQuestionTemplateId;
  const toResult = (response: ApiResponse<unknown>) => ({
    success: response.success,
    message: getApiMessage(response),
    jobScreeningQuestionTemplateId,
  });

  let templateResponse: ApiResponse<unknown>;

  if (jobScreeningQuestionTemplateId) {
    const removeFailure = await getFirstFailure([
      ...savedIdealAnswers
        .filter(({ idealAnswer }) => !formIdealAnswers.includes(idealAnswer))
        .map(({ jobScreeningTemplateIdealAnswerId }) =>
          deleteJobScreeningTemplateIdealAnswer(
            jobScreeningTemplateIdealAnswerId,
          ),
        ),
      ...savedOptions
        .filter(
          ({ value }) => !formOptions.some((option) => option.value === value),
        )
        .map(({ jobScreeningQuestionOptionTemplateId }) =>
          deleteJobScreeningQuestionOptionTemplate(
            jobScreeningQuestionOptionTemplateId,
          ),
        ),
    ]);
    if (removeFailure) return toResult(removeFailure);

    templateResponse = await updateJobScreeningQuestionTemplate({
      jobScreeningQuestionTemplateId,
      jobScreeningQuestionTemplate: templatePayload,
    });
  } else {
    const createResponse = await createJobScreeningQuestionTemplate({
      ...templatePayload,
      jobProfileId,
    });
    jobScreeningQuestionTemplateId =
      createResponse.data?.jobScreeningQuestionTemplateId;
    templateResponse = createResponse;
  }

  if (!templateResponse.success || !jobScreeningQuestionTemplateId) {
    return toResult(templateResponse);
  }
  const templateId = jobScreeningQuestionTemplateId;

  const optionFailure = await getFirstFailure(
    formOptions.flatMap(({ value, label }) => {
      const savedOption = savedOptions.find((option) => option.value === value);

      if (!savedOption) {
        return createJobScreeningQuestionOptionTemplate({
          jobScreeningQuestionTemplateId: templateId,
          value,
          label,
        });
      }

      return savedOption.label === label
        ? []
        : updateJobScreeningQuestionOptionTemplate({
            jobScreeningQuestionOptionTemplateId:
              savedOption.jobScreeningQuestionOptionTemplateId,
            label,
          });
    }),
  );
  if (optionFailure) return toResult(optionFailure);

  const idealAnswerFailure = await getFirstFailure(
    formIdealAnswers
      .filter(
        (idealAnswer) =>
          !savedIdealAnswers.some(
            (savedAnswer) => savedAnswer.idealAnswer === idealAnswer,
          ),
      )
      .map((idealAnswer) =>
        createJobScreeningTemplateIdealAnswer({
          jobScreeningQuestionTemplateId: templateId,
          idealAnswer,
        }),
      ),
  );
  if (idealAnswerFailure) return toResult(idealAnswerFailure);

  return toResult(templateResponse);
}
