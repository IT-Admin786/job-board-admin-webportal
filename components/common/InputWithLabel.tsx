"use Client";

import * as React from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { Label } from "@/components/ui/label";
import { InputWithLabelVariant } from "@/lib/types/common";

interface InputWithLabelProps {
  labelProps: React.ComponentProps<typeof Label>;
  inputProps: React.ComponentProps<"input">;
  variant?: InputWithLabelVariant;
  containerClassName?: string;
  error?: string;
}
const InputWithLabel = ({
  labelProps,
  inputProps,
  containerClassName,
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
        required={inputProps?.required}
        className={cn("whitespace-nowrap", labelClasses)}
      >
        {labelProps.children}
      </Label>
      <Input
        {...inputProps}
        className={cn(
          "border-input bg-transparent p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full",
          variant === InputWithLabelVariant.ROW && "col-span-4",
        )}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default InputWithLabel;
