"use server";

import {
  ApiEmailTemplate,
  emailTemplateApiDataSchema,
  emailTemplateApiSchema,
  EmailTemplateData,
} from "@/lib/schemas/template-management/email-template";
import { debugLog, handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getEmailTemplates(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<EmailTemplateData>> {
  try {
    const response = await serverApi({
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
    debugLog.info("error", e);
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}

export async function getEmailTemplateById(
  emailTemplateId: string,
): Promise<ApiResponse<ApiEmailTemplate>> {
  try {
    const response = await serverApi({
      path: `/email-templates/${emailTemplateId}`,
    });

    return {
      ...response,
      data: response.data
        ? emailTemplateApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
