"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { PageLoader } from "@/components/common";

import { verifyAdmin } from "@/lib/api/auth/me";
import { PATHS } from "@/lib/constants";
import {
  clearAuth,
  setAuthUser,
  useAppDispatch,
  useAppSelector,
} from "@/lib/store";

interface AuthGuardProps {
  children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isAuthorized = useAppSelector((state) => state.auth.isAuthorized);
  const hasVerified = useRef(false);

  useEffect(() => {
    if (isAuthorized || hasVerified.current) return;

    hasVerified.current = true;
    verifyAdmin().then((response) => {
      if (response.success && response.data?.authorized) {
        dispatch(setAuthUser(response.data.user));
      } else {
        dispatch(clearAuth());
        router.replace(PATHS.STAFF_AUTH.SIGN_IN);
      }
    });
  }, [isAuthorized, dispatch, router]);

  if (!isAuthorized) return <PageLoader />;

  return children;
}
