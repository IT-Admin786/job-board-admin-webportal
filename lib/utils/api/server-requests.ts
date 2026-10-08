"use server";

import { cookies } from "next/headers";

import { RequestMethod, RequestOptions } from "@/lib/types/api";
import { debugLog } from "@/lib/utils/common";
import { env } from "@/env";
import getHeaders from "./headers";
import { customFetch } from "./requests";

export default async function serverApi<TBody extends Record<string, unknown>>({
  path,
  method = RequestMethod.GET,
  customHeaders,
  unwrapResponse = true,
  body,
  query,
  apiScope = "admin",
}: RequestOptions<TBody>) {
  const { API_URL, API_VER } = env;

  try {
    // log the api route being requested: debugLog.info(API_URL + API_VER + url);

    const headers = await getHeaders(customHeaders);
    const response = await customFetch(
      API_URL,
      API_VER,
      path,
      method,
      body,
      headers,
      query,
      apiScope,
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

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("Authentication");
  return true;
}
