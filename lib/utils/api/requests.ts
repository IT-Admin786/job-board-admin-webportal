import { env } from "@/env";

import { Header, RequestMethod, RequestOptions } from "@/lib/types/api";
import { debugLog } from "@/lib/utils/common";

export function customFetch(
  apiUrl: string,
  apiVer: string,
  path: string,
  method: string,
  body?: Record<string, unknown>,
  headers?: Header,
  query?: Record<string, string>,
) {
  const url = new URL(`${apiUrl}/${apiVer}${path}`);

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  return fetch(url, {
    method: method,
    ...headers,
    credentials: "include",
    body: body ? JSON.stringify(body) : undefined,
  });
}

export async function api<TBody extends Record<string, unknown>>({
  path,
  method = RequestMethod.GET,
  unwrapResponse = true,
  body,
}: RequestOptions<TBody>) {
  const { API_URL, API_VER } = env;

  try {
    // log the api route being requested: debugLog.info(API_URL + API_VER + url);

    const response = await customFetch(API_URL, API_VER, path, method, body);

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
