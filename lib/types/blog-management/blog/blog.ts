import type { ConfirmModalProps } from "@/components/common";

import type { Blog, BlogFormValues } from "@/lib/schemas/blogs";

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

export interface BlogFormProps {
  defaultValues?: Blog;
}

export interface FeaturedImagePreview {
  name?: string;
  url: string;
}

export type BlogConfirmAction = () => Promise<void> | void;

export interface BlogConfirmConfig extends Pick<
  ConfirmModalProps,
  | "title"
  | "subtitle"
  | "confirmLabel"
  | "cancelLabel"
  | "secondaryLabel"
  | "showCancel"
  | "variant"
> {
  action: BlogConfirmAction;
  secondaryAction?: BlogConfirmAction;
}

export interface BlogFormActionsProps {
  isPublishedBlog: boolean;
  isSubmitting: boolean;
  onValidate: (onValid: () => void) => () => Promise<void>;
  onSave: (status: BlogStatus) => Promise<void>;
}
