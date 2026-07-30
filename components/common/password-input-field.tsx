import { Eye, EyeOff } from "lucide-react";
import * as React from "react";

import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";

import { InputWithLabelVariant, LabelProps } from "@/lib/types/common";
import { cn } from "@/lib/utils";

interface PasswordInputFieldProps {
  label: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  inputProps?: Omit<React.ComponentProps<"input">, "required" | "children">;
  required?: boolean;
  variant?: InputWithLabelVariant;
  containerClassName?: string;
  error?: string;
}

const PasswordInputField = ({
  label,
  labelProps,
  inputProps,
  containerClassName,
  required,
  variant = InputWithLabelVariant.COL,
  error,
}: PasswordInputFieldProps) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="relative w-full">
      <InputWithLabel
        label={label}
        labelProps={labelProps}
        containerClassName={containerClassName}
        variant={variant}
        error={error}
        required={required}
        inputProps={{
          ...inputProps,
          type: showPassword ? "text" : (inputProps?.type ?? "password"),
          className: cn("pr-12", inputProps?.className),
        }}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={showPassword ? "Hide password" : "Show password"}
        onClick={() => setShowPassword((prev) => !prev)}
        className={cn(
          "absolute right-2 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground",
          variant === InputWithLabelVariant.ROW
            ? "top-1/2 -translate-y-1/2"
            : "top-6",
        )}
      >
        {showPassword ? (
          <Eye className="size-4" />
        ) : (
          <EyeOff className="size-4" />
        )}
      </Button>
    </div>
  );
};

export { PasswordInputField };
