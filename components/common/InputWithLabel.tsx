"use Client";

import * as React from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { Label } from "./Label";

interface InputWithLabelProps extends React.ComponentProps<"input"> {
  label: string;
  required?: boolean;
  labelClassName?: string;
  className?: string;
  inputClassName?: string;
  error?: string;
}
const InputWithLabel = ({
  label,
  className,
  labelClassName,
  inputClassName,
  required,
  error,
  ...props
}: InputWithLabelProps) => {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <Label required={required} className={labelClassName}>
        {label}
      </Label>
      <Input {...props} className={inputClassName} />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default InputWithLabel;
