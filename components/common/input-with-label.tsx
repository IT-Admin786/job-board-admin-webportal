import * as React from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { InputWithLabelVariant, LabelProps } from "@/lib/types/common";
import { cn } from "@/lib/utils";

interface InputWithLabelProps {
  label: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  inputProps: Omit<React.ComponentProps<"input">, "required" | "children">;
  variant?: InputWithLabelVariant;
  containerClassName?: string;
  required?: boolean;
  error?: string;
}

const InputWithLabel = ({
  label,
  labelProps,
  inputProps,
  containerClassName,
  required = false,
  variant = InputWithLabelVariant.COL,
  error,
}: InputWithLabelProps) => {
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
        {...labelProps}
        required={required}
        className={cn("whitespace-nowrap", labelClasses, labelProps?.className)}
      >
        {label}
      </Label>
      <div
        className={cn(
          "flex flex-col w-full gap-1",
          variant === InputWithLabelVariant.ROW && "col-span-4",
        )}
      >
        <Input
          className={cn(
            "border-input bg-transparent p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full",
            variant === InputWithLabelVariant.ROW && "col-span-4",
          )}
          {...inputProps}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    </div>
  );
};

export default InputWithLabel;
