"use server";

import { cookies } from "next/headers";

import { Header } from "@/lib/types/api";

const getHeaders = async (
  customHeaders: Record<string, string> | undefined = undefined,
): Promise<Header> => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("Authentication")?.value;
  const authorization = accessToken ? `Bearer ${accessToken}` : "";

  if (customHeaders)
    return {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: authorization,
        ...customHeaders,
      },
      credentials: "include",
    };

  return {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: authorization,
    },
    credentials: "include",
  };
};

export default getHeaders;
