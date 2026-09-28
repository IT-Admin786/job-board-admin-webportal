"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { PageLoader } from "@/components/common";

import { verifyAdmin } from "@/lib/api/auth/me";
import { PATHS } from "@/lib/constants";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const { data, isPending } = useQuery({
    queryKey: ["auth-me"],
    queryFn: verifyAdmin,
  });
  const isAuthorized = data?.success && data.data?.authorized;

  useEffect(() => {
    if (!isPending && !isAuthorized) router.replace(PATHS.STAFF_AUTH.SIGN_IN);
  }, [isPending, isAuthorized, router]);

  if (!isAuthorized) return <PageLoader />;

  return children;
}
