import { SelectOption } from "@/lib/types";
import { BlogStatus } from "@/lib/types/blog-management";
import { capitalize } from "@/lib/utils";

export const BLOG_STATUS_OPTIONS: SelectOption[] = Object.values(
  BlogStatus,
).map((status) => ({ value: status, label: capitalize(status) }));
