import {
  createJobScreeningQuestionTemplateGroup,
  createJobScreeningQuestionTemplateGroupItem,
  deleteJobScreeningQuestionTemplateGroupItem,
  updateJobScreeningQuestionTemplateGroup,
} from "@/lib/api/template-management/job-screening-question-template-groups";
import {
  ApiJobScreeningQuestionTemplateGroupDetail,
  JobScreeningQuestionTemplateGroupFormValues,
} from "@/lib/schemas/template-management/job-screening-question-template-group";
import { getApiMessage } from "@/lib/utils";

interface JobScreeningQuestionTemplateGroupSaveResult {
  success: boolean;
  message: string;
}

async function getFirstFailure(requests: Promise<ApiResponse>[]) {
  const responses = await Promise.all(requests);
  return responses.find((response) => !response.success);
}

export async function saveJobScreeningQuestionTemplateGroup(
  {
    jobProfileId,
    name,
    description,
  }: JobScreeningQuestionTemplateGroupFormValues,
  jobScreeningQuestionTemplateIds: string[],
  savedGroup?: ApiJobScreeningQuestionTemplateGroupDetail,
): Promise<JobScreeningQuestionTemplateGroupSaveResult> {
  const groupPayload = { name, description };
  const savedItems = savedGroup?.items ?? [];
  const toResult = (response: ApiResponse<unknown>) => ({
    success: response.success,
    message: getApiMessage(response),
  });

  let groupResponse: ApiResponse<unknown>;
  let jobScreeningQuestionTemplateGroupId: string | undefined;

  if (savedGroup) {
    jobScreeningQuestionTemplateGroupId =
      savedGroup.jobScreeningQuestionTemplateGroupId;
    groupResponse = await updateJobScreeningQuestionTemplateGroup({
      jobScreeningQuestionTemplateGroupId,
      jobScreeningQuestionTemplateGroup: groupPayload,
    });
  } else {
    const createResponse = await createJobScreeningQuestionTemplateGroup({
      ...groupPayload,
      jobProfileId,
    });
    jobScreeningQuestionTemplateGroupId =
      createResponse.data?.jobScreeningQuestionTemplateGroupId;
    groupResponse = createResponse;
  }

  if (!groupResponse.success || !jobScreeningQuestionTemplateGroupId) {
    return toResult(groupResponse);
  }
  const groupId = jobScreeningQuestionTemplateGroupId;

  const itemFailure = await getFirstFailure([
    ...savedItems
      .filter(
        ({ jobScreeningQuestionTemplateId }) =>
          !jobScreeningQuestionTemplateIds.includes(
            jobScreeningQuestionTemplateId,
          ),
      )
      .map(({ jobScreeningQuestionTemplateGroupItemId }) =>
        deleteJobScreeningQuestionTemplateGroupItem(
          jobScreeningQuestionTemplateGroupItemId,
        ),
      ),
    ...jobScreeningQuestionTemplateIds
      .filter(
        (templateId) =>
          !savedItems.some(
            (item) => item.jobScreeningQuestionTemplateId === templateId,
          ),
      )
      .map((jobScreeningQuestionTemplateId) =>
        createJobScreeningQuestionTemplateGroupItem({
          jobScreeningQuestionTemplateGroupId: groupId,
          jobScreeningQuestionTemplateId,
        }),
      ),
  ]);
  if (itemFailure) return toResult(itemFailure);

  return toResult(groupResponse);
}
