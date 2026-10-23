import type { BlogFormValues } from "@/lib/schemas/blogs";

export enum BlogStatus {
  ALL = "all",
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

export interface BlogRequestPayload extends Omit<
  BlogFormValues,
  "tags" | "status"
> {
  status: BlogStatus;
  tagIds?: string[];
  contentMediaIds?: string[];
  removeFeaturedMedia?: boolean;
}
