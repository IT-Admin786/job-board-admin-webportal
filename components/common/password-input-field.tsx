import { Eye, EyeOff } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { InputWithLabelVariant, LabelProps } from "@/lib/types/common";
import { cn } from "@/lib/utils";

interface PasswordInputFieldProps {
  labelProps: LabelProps;
  inputProps: React.ComponentProps<"input">;
  variant?: InputWithLabelVariant;
  containerClassName?: string;
  error?: string;
}

const PasswordInputField = React.forwardRef<
  HTMLInputElement,
  PasswordInputFieldProps
>(
  (
    {
      labelProps,
      inputProps,
      containerClassName,
      variant = InputWithLabelVariant.COL,
      error,
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const containerClass =
      variant === InputWithLabelVariant.ROW
        ? "grid grid-cols-6 gap-2 items-center justify-center"
        : "flex flex-col gap-1";

    const labelClasses = cn(
      variant === InputWithLabelVariant.ROW
        ? "col-span-2 text-md font-semibold"
        : "text-md font-semibold",
    );

    return (
      <div className={cn(containerClass, containerClassName)}>
        <Label
          required={labelProps?.required}
          className={cn("whitespace-nowrap", labelClasses)}
        >
          {labelProps.children}
        </Label>
        <div
          className={cn(
            "relative",
            variant === InputWithLabelVariant.ROW && "col-span-4",
          )}
        >
          <Input
            {...inputProps}
            ref={ref}
            type={showPassword ? "text" : (inputProps?.type ?? "password")}
            required={inputProps?.required}
            className={cn(
              "border-input bg-transparent p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full pr-12",
              variant === InputWithLabelVariant.ROW && "col-span-4",
            )}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-2 flex h-auto w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </Button>
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  },
);

PasswordInputField.displayName = "PasswordInputField";

export { PasswordInputField };
