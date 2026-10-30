import { SelectOption } from "@/lib/types/common";

export enum BlogCommentStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}
export const BLOG_COMMENT_STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "All" },
  { value: BlogCommentStatus.PENDING, label: "Pending" },
  { value: BlogCommentStatus.APPROVED, label: "Approved" },
  { value: BlogCommentStatus.REJECTED, label: "Rejected" },
];

export const BLOG_COMMENT_STATUS_BADGE_VARIANTS = {
  [BlogCommentStatus.PENDING]: "secondary",
  [BlogCommentStatus.APPROVED]: "success",
  [BlogCommentStatus.REJECTED]: "destructive",
} as const;
