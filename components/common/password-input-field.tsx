import { VariantProps } from "class-variance-authority";
import { Eye, EyeOff } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { FIELD_VARIANTS } from "@/lib/constants";
import { InputFieldProps } from "@/lib/types/common";
import { cn } from "@/lib/utils";

const PasswordInputField = ({
  label,
  labelProps,
  inputProps: { value: inputValue, ...inputProps },
  containerClassName,
  required,
  error,
  orientation,
}: InputFieldProps & VariantProps<typeof FIELD_VARIANTS>) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <Field className={containerClassName} orientation={orientation}>
      <FieldLabel
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </FieldLabel>
      <div className="relative">
        <Input
          className={cn(
            "border-input bg-transparent p-4 pr-12 focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full",
          )}
          value={inputValue ?? ""}
          aria-invalid={Boolean(error)}
          {...inputProps}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={showPassword ? "Hide password" : "Show password"}
          onClick={() => setShowPassword((prev) => !prev)}
          className={cn(
            "absolute right-2 flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground",
            "top-1/2 -translate-y-1/2",
          )}
        >
          {showPassword ? (
            <Eye className="size-4" />
          ) : (
            <EyeOff className="size-4" />
          )}
        </Button>
      </div>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
};

export { PasswordInputField };
