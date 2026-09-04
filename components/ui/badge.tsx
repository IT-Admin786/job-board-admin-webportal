import { type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import * as React from "react";

import { BADGE_VARIANTS } from "@/lib/constants";
import { cn } from "@/lib/utils/index";

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof BADGE_VARIANTS> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(BADGE_VARIANTS({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, BADGE_VARIANTS };
