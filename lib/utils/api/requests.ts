import { redirect } from "next/navigation";

import {
  DEFAULT_API_ERROR_MESSAGE,
  PATHS,
  UNAUTHORIZED_STATUS_CODE,
} from "@/lib/constants";
import {
  DownloadedFile,
  Header,
  RequestMethod,
  RequestOptions,
} from "@/lib/types/api";
import {
  debugLog,
  getFileNameFromContentDisposition,
} from "@/lib/utils/common";
import { env } from "@/env";

export async function customFetch(
  apiUrl: string,
  apiVer: string,
  path: string,
  method: string,
  body?: Record<string, unknown> | FormData,
  headers?: Header,
  query?: Record<string, string>,
) {
  const url = new URL(`${apiUrl}/${apiVer}/admin${path}`);

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });
  let bodyJson: string | undefined;

  if (body && !(body instanceof FormData)) {
    const filteredBodyEntries = Object.entries(body).filter(([, value]) => {
      return value !== undefined && value !== null && value !== "";
    });
    const filteredBodyObject = Object.fromEntries(filteredBodyEntries);

    bodyJson = JSON.stringify(filteredBodyObject);
  }

  const response = await fetch(url, {
    method: method,
    ...headers,
    credentials: "include",
    body: body instanceof FormData ? body : bodyJson,
  });

  if (response.status === UNAUTHORIZED_STATUS_CODE) {
    if (typeof window === "undefined") redirect(PATHS.STAFF_AUTH.SIGN_IN);
    if (window.location.pathname !== PATHS.STAFF_AUTH.SIGN_IN) {
      window.location.replace(PATHS.STAFF_AUTH.SIGN_IN);
    }
  }

  return response;
}

export async function api<TBody extends Record<string, unknown>>({
  path,
  method = RequestMethod.GET,
  unwrapResponse = true,
  body,
  query,
  customHeaders,
}: RequestOptions<TBody>) {
  const { NEXT_PUBLIC_API_URL, NEXT_PUBLIC_API_VER } = env;

  try {
    // log the api route being requested: debugLog.info(API_URL + API_VER + url);

    const headers: Header = {
      headers:
        body instanceof FormData ? {} : { "Content-Type": "application/json" },
      credentials: "include",
      ...customHeaders,
    };

    const response = await customFetch(
      NEXT_PUBLIC_API_URL,
      NEXT_PUBLIC_API_VER,
      path,
      method,
      body,
      headers,
      query,
    );

    if (unwrapResponse) {
      return await response.json();
    }

    return response;
    //log the response: debugLog.info(res);
  } catch (error) {
    debugLog.info(error);
    throw error;
  }
}

export async function apiFile({
  path,
  query,
  fallbackFileName,
}: Pick<RequestOptions<never>, "path" | "query"> & {
  fallbackFileName: string;
}): Promise<ApiResponse<DownloadedFile>> {
  const response: Response = await api({ path, query, unwrapResponse: false });

  if (!response.ok) {
    const errorBody: Partial<ApiResponse> | undefined = await response
      .json()
      .catch(() => undefined);

    return {
      success: false,
      message: errorBody?.message ?? DEFAULT_API_ERROR_MESSAGE,
    };
  }

  return {
    success: true,
    message: "File downloaded successfully",
    data: {
      blob: await response.blob(),
      fileName: getFileNameFromContentDisposition(
        response.headers.get("Content-Disposition"),
        fallbackFileName,
      ),
    },
  };
}
