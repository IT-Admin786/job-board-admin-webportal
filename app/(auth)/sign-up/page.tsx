"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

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

import {
  signUpDefaultValues,
  SignUpFormValues,
  signUpSchema,
} from "@/lib/schemas";
import { debugLog } from "@/lib/utils";

export default function SignUp() {
  const {
    handleSubmit,
    control,
    setError,
    formState: { isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: signUpDefaultValues,
  });
  const onSubmit = (data: SignUpFormValues) => {
    if (
      data.password &&
      data.confirmPassword &&
      data.password !== data.confirmPassword
    ) {
      return setError("confirmPassword", {
        message: "Passwords do not match",
      });
    }
    debugLog.info(data);
  };
  return (
    <>
      <div className="flex flex-col h-9/10 pt-20 w-sm mx-auto gap-6">
        <h1 className="text-3xl font-bold text-center">Job Board Admin</h1>
        <Card className="w-full shadow-md p-2 py-8">
          <CardHeader>
            <CardTitle>Create an account</CardTitle>
            <CardDescription>
              Enter your email and password to create an account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-2"
            >
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    labelProps={{
                      children: "Email",
                    }}
                    inputProps={{
                      ...field,
                      type: "email",
                      placeholder: "Enter Email",
                      autoComplete: "off",
                    }}
                    error={fieldState.error?.message}
                    required={true}
                  />
                )}
              />
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <PasswordInputField
                    labelProps={{ children: "Password" }}
                    inputProps={{
                      ...field,
                      placeholder: "Enter Password",
                      autoComplete: "off",
                    }}
                    error={fieldState.error?.message}
                    required={true}
                  />
                )}
              />
              <Controller
                name="confirmPassword"
                control={control}
                render={({ field, fieldState }) => (
                  <PasswordInputField
                    labelProps={{ children: "Confirm Password" }}
                    inputProps={{
                      ...field,
                      placeholder: "Re-Enter Password",
                      autoComplete: "off",
                    }}
                    error={fieldState.error?.message}
                    required={true}
                  />
                )}
              />
              <Button
                size="lg"
                variant="default"
                className="w-full mt-4"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing up..." : "Sign up"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
