"use client";

import { ButtonProps, ButtonVariant } from "@/lib/types/common";
import { cn } from "@/lib/utils";

function getVariantClassName(variant: ButtonVariant) {
  switch (variant) {
    case ButtonVariant.ICON:
      return "bg-(--light-orange-100) disabled:hover:!text-(--brand-black) hover:!text-white disabled:hover:bg-(--light-orange-100) hover:bg-(--brand-orange) p-2 !text-(--brand-black)";
    case ButtonVariant.OUTLINE:
      return "rounded-3xl text-sm border border-(--brand-black) bg-white hover:bg-gray-100";
    case ButtonVariant.NONE:
      return "";
    default:
      return "bg-(--brand-orange) !text-white hover:bg-(--brand-orange-200) rounded-3xl";
  }
}

export function Button({
  className,
  children,
  startIcon,
  endIcon,
  variant = ButtonVariant.PRIMARY,
  type = "button",
  ...props
}: ButtonProps) {
  const Icon = startIcon;
  const EndIcon = endIcon;
  return (
    <button
      type={type}
      className={cn(
        "disabled:cursor-not-allowed disabled:opacity-60 rounded-md flex items-center justify-start gap-2 px-4 py-2",
        getVariantClassName(variant),
        className,
      )}
      {...props}
    >
      {Icon && <Icon className="size-4" />}
      {children}
      {EndIcon && <EndIcon className="size-4" />}
    </button>
  );
}
