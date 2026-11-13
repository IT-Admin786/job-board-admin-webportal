import {
  ApiEmailTemplate,
  emailTemplateApiDataSchema,
  EmailTemplateData,
  EmailTemplateFormValues,
} from "@/lib/schemas/template-management/email-template";
import { RequestMethod } from "@/lib/types/api";
import { EmailTemplatePutPayload } from "@/lib/types/api/email-template";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getEmailTemplatesClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<EmailTemplateData>> {
  try {
    const response = await api({
      path: "/email-templates",
      query,
    });

    return {
      ...response,
      data: response.data
        ? emailTemplateApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createEmailTemplate(
  payload: EmailTemplateFormValues,
): Promise<ApiResponse<EmailTemplateFormValues>> {
  try {
    return await api<EmailTemplateFormValues>({
      path: "/email-templates",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateEmailTemplate(
  payload: EmailTemplatePutPayload,
): Promise<ApiResponse<EmailTemplateFormValues>> {
  try {
    return await api<Partial<EmailTemplateFormValues>>({
      path: `/email-templates/${payload.emailTemplateId}`,
      method: RequestMethod.PUT,
      body: payload.emailTemplate,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteEmailTemplate(
  emailTemplate: ApiEmailTemplate,
): Promise<ApiResponse<ApiEmailTemplate>> {
  try {
    return await api<ApiEmailTemplate>({
      path: `/email-templates/${emailTemplate.emailTemplateId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateEmailTemplate(
  emailTemplateId: string,
): Promise<ApiResponse<ApiEmailTemplate>> {
  try {
    return await api<ApiEmailTemplate>({
      path: `/email-templates/${emailTemplateId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateEmailTemplate(
  emailTemplateId: string,
): Promise<ApiResponse<ApiEmailTemplate>> {
  try {
    return await api<ApiEmailTemplate>({
      path: `/email-templates/${emailTemplateId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
