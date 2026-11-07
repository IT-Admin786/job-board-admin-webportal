import { SelectOption } from "@/lib/types";
import { BlogStatus } from "@/lib/types/blog-management";
import { capitalize } from "@/lib/utils";

export const BLOG_STATUS_OPTIONS: SelectOption[] = Object.values(
  BlogStatus,
).map((status) => ({ value: status, label: capitalize(status) }));

export const BLOG_SAVE_CONFIRMATION = {
  title: "Save Blog",
  subtitle:
    "Do you want to publish this blog now or save it as a draft? Drafts are not visible to readers.",
  confirmLabel: "Save and Publish",
  secondaryLabel: "Save as Draft",
};

export const BLOG_UPDATE_CONFIRMATION = {
  title: "Save Changes",
  subtitle:
    "Are you sure you want to save these changes? They will be visible on the published blog.",
  confirmLabel: "Save Changes",
};

export const BLOG_DISCARD_CONFIRMATION = {
  title: "Discard Changes",
  subtitle:
    "Are you sure you want to discard changes? Any unsaved changes will be lost.",
  confirmLabel: "Discard",
  cancelLabel: "Keep Editing",
};
