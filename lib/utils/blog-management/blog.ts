import { VariantProps } from "class-variance-authority";

import { BADGE_VARIANTS } from "@/lib/constants";
import { BlogStatus } from "@/lib/types/blog-management";

export function getBlogStatusBadgeVariant(
  status?: BlogStatus | null,
): VariantProps<typeof BADGE_VARIANTS>["variant"] {
  switch (status) {
    case BlogStatus.PUBLISHED:
      return "success";
    case BlogStatus.ARCHIVED:
      return "destructive";
    default:
      return "secondary";
  }
}
