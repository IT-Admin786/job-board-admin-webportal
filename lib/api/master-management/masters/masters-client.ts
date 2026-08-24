import {
  ApiMaster,
  MasterFormValues,
} from "@/lib/schemas/master-management/master/master-schema";
import { RequestMethod } from "@/lib/types/api";
import { MasterPutPayload } from "@/lib/types/api/master";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createMaster(
  payload: MasterFormValues,
): Promise<ApiResponse<MasterFormValues>> {
  try {
    return await api<MasterFormValues>({
      path: "/masters",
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

export async function getMasterById(
  masterId: string,
): Promise<ApiResponse<ApiMaster>> {
  try {
    const response = await api<ApiMaster>({
      path: `/masters/${masterId}`,
      method: RequestMethod.GET,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateMaster(
  payload: MasterPutPayload,
): Promise<ApiResponse<MasterFormValues>> {
  try {
    const response = await api<Partial<MasterFormValues>>({
      path: `/masters/${payload.masterId}`,
      method: RequestMethod.PUT,
      body: payload.master,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteMaster(
  master: ApiMaster,
): Promise<ApiResponse<ApiMaster>> {
  try {
    const response = await api<ApiMaster>({
      path: `/masters/${master.masterId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateMaster(
  masterId: string,
): Promise<ApiResponse<ApiMaster>> {
  try {
    const response = await api<ApiMaster>({
      path: `/masters/${masterId}/activate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateMaster(
  masterId: string,
): Promise<ApiResponse<ApiMaster>> {
  try {
    const response = await api<ApiMaster>({
      path: `/masters/${masterId}/deactivate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreMaster(
  masterId: string,
): Promise<ApiResponse<ApiMaster>> {
  try {
    const response = await api<ApiMaster>({
      path: `/masters/${masterId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
