"use server";

import { cookies } from "next/headers";

import { Header } from "@/lib/types/api";

const getHeaders = async (
  customHeaders: Record<string, string> | undefined = undefined,
): Promise<Header> => {
  const cookieStore = await cookies();
  const jwtCookies = cookieStore.getAll();
  const cookieHeaderValue = jwtCookies
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");

  if (customHeaders)
    return {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: cookieHeaderValue,
        ...customHeaders,
      },
      credentials: "include",
    };

  return {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Cookie: cookieHeaderValue,
    },
    credentials: "include",
  };
};

export default getHeaders;
