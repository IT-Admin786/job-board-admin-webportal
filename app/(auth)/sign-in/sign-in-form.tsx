"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import InputWithLabel from "@/components/common/input-with-label";
import { PasswordInputField } from "@/components/common/password-input-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { loginAdmin } from "@/lib/api/auth/sign-in";
import { PATHS } from "@/lib/constants";
import {
  signInDefaultValues,
  SignInFormValues,
  signInSchema,
} from "@/lib/schemas/auth/sign-in";
import { clearAuth, useAppDispatch } from "@/lib/store";
import { getApiMessage } from "@/lib/utils";
import { logout } from "@/lib/utils/api";

export default function SignInForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: signInDefaultValues,
  });

  useEffect(() => {
    logout();
    dispatch(clearAuth());
    queryClient.clear();
  }, [dispatch, queryClient]);

  const onSubmit = async (payload: SignInFormValues) => {
    const response = await loginAdmin(payload);
    const message = getApiMessage(response);

    if (response.success) {
      toast.success(message);
      router.push(PATHS.HOME);
    } else {
      toast.error(message);
    }
  };
  return (
    <>
      <div className="flex flex-col justify-center items-center h-9/10 pt-20 w-sm mx-auto gap-6">
        <h1 className="text-3xl font-bold text-center">Job Board Admin</h1>
        <Card className="w-full shadow-md p-2 py-8">
          <CardHeader>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>
              Enter your credentials to sign in to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Email"
                    inputProps={{
                      ...field,
                      placeholder: "Enter Email",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    error={fieldState?.error?.message}
                  />
                )}
              />

              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <PasswordInputField
                    label="Password"
                    inputProps={{
                      ...field,
                      placeholder: "Enter Password",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    error={fieldState?.error?.message}
                  />
                )}
              />
              <div className="flex justify-end">
                <Button loading={isSubmitting}>
                  {isSubmitting ? "Signing in..." : "Sign In"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
