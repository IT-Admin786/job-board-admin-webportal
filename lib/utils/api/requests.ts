import { redirect, unstable_rethrow } from "next/navigation";

import {
  LOGIN_API_PATH,
  PATHS,
  UNAUTHORIZED_STATUS_CODE,
} from "@/lib/constants";
import { Header, RequestMethod, RequestOptions } from "@/lib/types/api";
import { debugLog } from "@/lib/utils/common";
import { env } from "@/env";

export async function customFetch(
  apiUrl: string,
  apiVer: string,
  path: string,
  method: string,
  body?: Record<string, unknown>,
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

  if (body) {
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
    body: bodyJson,
  });

  if (response.status === UNAUTHORIZED_STATUS_CODE && path !== LOGIN_API_PATH) {
    if (typeof window === "undefined") redirect(PATHS.STAFF_AUTH.SIGN_IN);
    window.location.replace(PATHS.STAFF_AUTH.SIGN_IN);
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
      headers: {
        "Content-Type": "application/json",
      },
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
    unstable_rethrow(error);
    debugLog.info(error);
    throw error;
  }
}
