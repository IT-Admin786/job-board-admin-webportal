import { VariantProps } from "class-variance-authority";

import { BADGE_VARIANTS, MEDIA_ID_ATTRIBUTE } from "@/lib/constants";
import type { BlogMedia } from "@/lib/schemas/blogs";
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

/**
 * Media library ids used in blog content: every image or video inserted from
 * the library carries a data-media-id. Content saved before that attribute
 * existed is matched by url against the blog's current content media.
 */
export function getContentMediaIds(
  content: string,
  currentMedia: BlogMedia[] = [],
): string[] {
  const document = new DOMParser().parseFromString(content, "text/html");
  const mediaIdByUrl = new Map(
    currentMedia.map(({ media }) => [media.fileUrl, media.mediaId]),
  );
  const mediaIds = new Set<string>();

  document.querySelectorAll("img, video").forEach((element) => {
    const mediaId =
      element.getAttribute(MEDIA_ID_ATTRIBUTE) ??
      mediaIdByUrl.get(element.getAttribute("src") ?? "");

    if (mediaId) {
      mediaIds.add(mediaId);
    }
  });

  return [...mediaIds];
}
