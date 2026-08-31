import { State, StateFormValues } from "@/lib/schemas";
import { RequestMethod } from "@/lib/types/api/api";
import { StatePutPayload } from "@/lib/types/api/state";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createState(
  payload: StateFormValues,
): Promise<ApiResponse<StateFormValues>> {
  try {
    return await api<StateFormValues>({
      path: "/states",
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

export async function updateState(
  payload: StatePutPayload,
): Promise<ApiResponse<StateFormValues>> {
  try {
    const response = await api<Partial<StateFormValues>>({
      path: `/states/${payload.stateId}`,
      method: RequestMethod.PUT,
      body: payload.state,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteState(state: State): Promise<ApiResponse<State>> {
  try {
    const response = await api<State>({
      path: `/states/${state.stateId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateState(
  stateId: number,
): Promise<ApiResponse<State>> {
  try {
    const response = await api<State>({
      path: `/states/${stateId}/activate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateState(
  stateId: number,
): Promise<ApiResponse<State>> {
  try {
    const response = await api<State>({
      path: `/states/${stateId}/deactivate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
