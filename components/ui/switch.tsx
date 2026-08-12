"use client";

import { Switch as RadixSwitch } from "radix-ui";

import { SwitchProps } from "@/lib/types";

export function Switch({
  checked,
  onCheckedChange,
  className,
  ...props
}: SwitchProps) {
  return (
    <RadixSwitch.Root
      className={`SwitchRoot ${className}`}
      checked={checked}
      onCheckedChange={onCheckedChange}
      {...props}
    >
      <RadixSwitch.Thumb className="SwitchThumb" />
    </RadixSwitch.Root>
  );
}
