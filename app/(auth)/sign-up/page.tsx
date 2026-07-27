"use client";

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

export default function SignUp() {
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
            <form className="flex flex-col gap-2">
              <InputWithLabel
                labelProps={{
                  children: "Email",
                  required: true,
                }}
                inputProps={{
                  type: "email",
                  placeholder: "Enter Email",
                  required: true,
                }}
              />
              <PasswordInputField
                labelProps={{ children: "Password", required: true }}
                inputProps={{
                  placeholder: "Enter Password",
                  required: true,
                }}
              />
              <PasswordInputField
                labelProps={{ children: "Confirm Password", required: true }}
                inputProps={{
                  placeholder: "Confirm Password",
                  required: true,
                }}
              />
              <Button
                variant="default"
                className="w-full mt-4 h-10"
                type="submit"
              >
                Sign up
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
