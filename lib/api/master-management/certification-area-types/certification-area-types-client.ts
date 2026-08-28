import {
  CertificationAreaType,
  CertificationAreaTypeFormValues,
} from "@/lib/schemas/master-management/certification-area-type/certification-area-type-schema";
import { RequestMethod } from "@/lib/types/api";
import { CertificationAreaTypePutPayload } from "@/lib/types/api/certification-area-type";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createCertificationAreaType(
  payload: CertificationAreaTypeFormValues,
): Promise<ApiResponse<CertificationAreaTypeFormValues>> {
  try {
    return await api<CertificationAreaTypeFormValues>({
      path: "/certification-area-types",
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

export async function getCertificationAreaTypeById(
  certificationAreaTypeId: string,
): Promise<ApiResponse<CertificationAreaType>> {
  try {
    const response = await api<CertificationAreaType>({
      path: `/certification-area-types/${certificationAreaTypeId}`,
      method: RequestMethod.GET,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateCertificationAreaType(
  payload: CertificationAreaTypePutPayload,
): Promise<ApiResponse<CertificationAreaTypeFormValues>> {
  try {
    const response = await api<Partial<CertificationAreaTypeFormValues>>({
      path: `/certification-area-types/${payload.certificationAreaTypeId}`,
      method: RequestMethod.PUT,
      body: payload.certificationAreaType,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteCertificationAreaType(
  certificationAreaType: CertificationAreaType,
): Promise<ApiResponse<CertificationAreaType>> {
  try {
    const response = await api<CertificationAreaType>({
      path: `/certification-area-types/${certificationAreaType.certificationAreaTypeId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreCertificationAreaType(
  certificationAreaTypeId: string,
): Promise<ApiResponse<CertificationAreaType>> {
  try {
    const response = await api<CertificationAreaType>({
      path: `/certification-area-types/${certificationAreaTypeId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
