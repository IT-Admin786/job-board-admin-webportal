import {
  ApiCertificationArea,
  CertificationAreaFormValues,
} from "@/lib/schemas/master-management/certification-area";
import { RequestMethod } from "@/lib/types/api";
import { CertificationAreaPutPayload } from "@/lib/types/api/certification-area";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createCertificationArea(
  payload: CertificationAreaFormValues,
): Promise<ApiResponse<CertificationAreaFormValues>> {
  try {
    return await api<CertificationAreaFormValues>({
      path: "/certification-areas",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}

export async function getCertificationAreaById(
  certificationAreaId: string,
): Promise<ApiResponse<ApiCertificationArea>> {
  try {
    const response = await api<ApiCertificationArea>({
      path: `/certification-areas/${certificationAreaId}`,
      method: RequestMethod.GET,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateCertificationArea(
  payload: CertificationAreaPutPayload,
): Promise<ApiResponse<CertificationAreaFormValues>> {
  try {
    const response = await api<Partial<CertificationAreaFormValues>>({
      path: `/certification-areas/${payload.certificationAreaId}`,
      method: RequestMethod.PUT,
      body: payload.certificationArea,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteCertificationArea(
  certificationArea: ApiCertificationArea,
): Promise<ApiResponse<ApiCertificationArea>> {
  try {
    const response = await api<ApiCertificationArea>({
      path: `/certification-areas/${certificationArea.certificationAreaId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreCertificationArea(
  certificationAreaId: string,
): Promise<ApiResponse<ApiCertificationArea>> {
  try {
    const response = await api<ApiCertificationArea>({
      path: `/certification-areas/${certificationAreaId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
