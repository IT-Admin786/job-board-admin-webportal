"use server";

import { cookies } from "next/headers";

import { Header } from "@/lib/types/api";

const getHeaders = async (
  customHeaders: Record<string, string> | undefined = undefined,
): Promise<Header> => {
  const cookieStore = await cookies();
  const jwtCookie = cookieStore.get("Authentication");
  const cookie = `${jwtCookie?.name}=${jwtCookie?.value}`;

  if (customHeaders)
    return {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: cookie,
        ...customHeaders,
      },
      credentials: "include",
    };

  return {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Cookie: cookie,
    },
    credentials: "include",
  };
};

export default getHeaders;
