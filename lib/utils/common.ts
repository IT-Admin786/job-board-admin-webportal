import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { format, isValid, parse } from "date-fns";
import { unstable_rethrow } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { ZodError } from "zod";

import {
  BYTES_PER_KILOBYTE,
  DateFormat,
  DEFAULT_API_ERROR_MESSAGE,
  FileSizeUnit,
  PATHS,
  SIDEBAR_EXCLUDED_PATHS,
  SLUG_MAX_LENGTH,
  SLUG_STOP_WORDS,
  YOUTUBE_EMBED_BASE_URL,
  YOUTUBE_HOST_PREFIX_REGEX,
  YOUTUBE_HOSTS,
  YOUTUBE_SHORT_LINK_HOST,
  YOUTUBE_START_SECONDS_REGEX,
  YOUTUBE_VIDEO_ID_REGEX,
  YOUTUBE_VIDEO_PATH_PREFIXES,
} from "@/lib/constants";
import { Address } from "@/lib/schemas/district-and-school";
import {
  PathLabelKey,
  PathTree,
  SelectOption,
  SelectOptionValue,
} from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getPathTreeEntries(tree: PathTree) {
  return (Object.entries(tree) as [PathLabelKey, PathTree][]).filter(
    ([key]) => !SIDEBAR_EXCLUDED_PATHS.includes(key),
  );
}

export function isPathMatch(path: string, value: string) {
  return path === value || path.startsWith(`${value}/`);
}

export function isDev() {
  return process.env.NODE_ENV === "development";
}
export const debugLog = {
  info: (...args: unknown[]) => isDev() && console.log(...args),
  warn: (...args: unknown[]) => isDev() && console.warn(...args),
  error: (...args: unknown[]) => isDev() && console.error(...args),
};

export function getPathLabelHeaderKeyFromPath(path: string): PathLabelKey {
  const entries = getPathTreeEntries(PATHS);
  let key: PathLabelKey = "HOME";

  entries.forEach(([pathKey, value]) => {
    if (typeof value === "string") {
      if (isPathMatch(path, value)) {
        key = pathKey;
      }
    } else {
      const entries = getPathTreeEntries(value);

      entries.forEach(([, value]) => {
        if (typeof value === "string" && isPathMatch(path, value)) {
          key = pathKey;
        }
      });
    }
  });

  return key;
}

export function toSnakeCase(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const HTML_BLOCK_SELECTOR =
  "p, div, h1, h2, h3, h4, h5, h6, li, blockquote, pre";

export const stripHtml = (htmlString: string): string => {
  if (typeof window === "undefined") return htmlString; // Fallback for Server-Side Rendering pass
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");

  doc.body
    .querySelectorAll("br")
    .forEach((lineBreak) => lineBreak.replaceWith(" "));
  doc.body
    .querySelectorAll(HTML_BLOCK_SELECTOR)
    .forEach((block) => block.append(" "));

  return doc.body.textContent?.replace(/\s+/g, " ").trim() || "";
};

export function getPathLabelKeyFromPath(path: string): PathLabelKey {
  const entries = getPathTreeEntries(PATHS);
  let key: PathLabelKey = "HOME";

  entries.forEach(([pathKey, value]) => {
    if (typeof value === "string") {
      if (isPathMatch(path, value)) {
        key = pathKey;
      }
    } else {
      const entries = getPathTreeEntries(value);

      entries.forEach(([subPathKey, value]) => {
        if (typeof value === "string" && isPathMatch(path, value)) {
          key = subPathKey;
        }
      });
    }
  });

  return key;
}

export function getSchemaFieldName(fieldName?: string) {
  return fieldName ?? "This Field";
}

export function getAddressLabel(address: Address) {
  return `${address.addressLine1}, ${address.city || "No City"}, ${address.state || "No State"}- ${address.zipCode}`;
}

export function handleApiError(e: unknown) {
  unstable_rethrow(e);

  let message = DEFAULT_API_ERROR_MESSAGE;

  debugLog.error(e);
  if (e instanceof ZodError) {
    message = "Internal Server Error";
  }

  return {
    success: false,
    message: message,
  };
}

export function getApiMessage(response: ApiResponse<unknown>): string {
  if (Array.isArray(response.message)) {
    return response.message?.[0] || DEFAULT_API_ERROR_MESSAGE;
  }

  return response.message;
}

export function safeDateFormat(
  date: Date | string | number | null | undefined,
  dateFormat: DateFormat = DateFormat.DATE,
  fallback: string | null = "-",
): string | null {
  if (date === null || date === undefined || date === "") {
    return fallback;
  }

  const parsedDate = date instanceof Date ? date : new Date(date);

  if (!isValid(parsedDate)) {
    return fallback;
  }

  return format(parsedDate, dateFormat);
}

export function safeDateParse(
  dateString: string | null | undefined,
  dateFormat: DateFormat = DateFormat.DATE,
): Date | null {
  if (!dateString) {
    return null;
  }
  try {
    const parsedDate = parse(dateString, dateFormat, new Date());

    return isValid(parsedDate) ? parsedDate : null;
  } catch (e) {
    debugLog.error(e);
    return null;
  }
}

export function getFullName(firstName: string, lastName?: string | null) {
  return `${firstName} ${lastName ?? ""}`;
}

export function getPaginationRange(
  currentPage: number,
  totalPages: number,
  siblingCount = 5,
): number[] {
  const range: number[] = [];

  for (
    let page = currentPage - siblingCount;
    page <= currentPage + siblingCount;
    page++
  ) {
    if (page >= 1 && page <= totalPages) {
      range.push(page);
    }
  }

  return range;
}

export function slugify(value: string): string {
  const allWords = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]+/g, "")
    .split(/[\s-]+/)
    .filter(Boolean);

  const meaningfulWords = allWords.filter((word) => !SLUG_STOP_WORDS.has(word));
  const words = meaningfulWords.length > 0 ? meaningfulWords : allWords;

  let slug = "";
  for (const word of words) {
    const nextSlug = slug ? `${slug}-${word}` : word;

    if (nextSlug.length > SLUG_MAX_LENGTH) {
      break;
    }

    slug = nextSlug;
  }

  return slug || words.join("-").slice(0, SLUG_MAX_LENGTH).replace(/-+$/, "");
}

/** Formats a single amount as USD, e.g. "$140K" (compact) or "$140,000.00" (standard). */
export function formatMoney(value: number, isCompact = false): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: isCompact ? "compact" : "standard",
  }).format(value);
}

export function getOptionLabel(
  options: SelectOption[],
  value?: SelectOptionValue | null,
) {
  return options.find((option) => option.value === value)?.label;
}

export function toFormData(values: Record<string, unknown>): FormData {
  const formData = new FormData();

  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (value instanceof Blob) {
      formData.append(key, value);
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => formData.append(key, String(item)));
      return;
    }

    formData.append(key, String(value));
  });

  return formData;
}

export function formatFileSize(
  bytes: number | null | undefined,
  fallback: string = "-",
): string {
  if (bytes === null || bytes === undefined) {
    return fallback;
  }

  const fileSizeUnits = Object.values(FileSizeUnit);
  let size = bytes;
  let unitIndex = 0;

  while (size >= BYTES_PER_KILOBYTE && unitIndex < fileSizeUnits.length - 1) {
    size /= BYTES_PER_KILOBYTE;
    unitIndex++;
  }

  const fractionDigits = unitIndex === 0 || Number.isInteger(size) ? 0 : 1;

  return `${size.toFixed(fractionDigits)} ${fileSizeUnits[unitIndex]}`;
}

function getYoutubeVideoId(url: URL): string | undefined {
  const host = url.hostname.replace(YOUTUBE_HOST_PREFIX_REGEX, "");
  const [firstSegment, secondSegment] = url.pathname.split("/").filter(Boolean);

  if (host === YOUTUBE_SHORT_LINK_HOST) {
    return firstSegment;
  }
  if (!YOUTUBE_HOSTS.includes(host)) {
    return undefined;
  }
  if (firstSegment === "watch") {
    return url.searchParams.get("v") ?? undefined;
  }
  return YOUTUBE_VIDEO_PATH_PREFIXES.includes(firstSegment)
    ? secondSegment
    : undefined;
}

export function getYoutubeEmbedUrl(link: string): string | null {
  if (!URL.canParse(link.trim())) {
    return null;
  }

  const url = new URL(link.trim());
  const videoId = getYoutubeVideoId(url);

  if (!videoId || !YOUTUBE_VIDEO_ID_REGEX.test(videoId)) {
    return null;
  }

  const startTime = url.searchParams.get("t") ?? url.searchParams.get("start");
  const startSeconds = startTime?.match(YOUTUBE_START_SECONDS_REGEX)?.[1];

  return `${YOUTUBE_EMBED_BASE_URL}${videoId}${startSeconds ? `?start=${startSeconds}` : ""}`;
}

export function isDateBefore(date?: string | null, compareTo?: string | null) {
  if (!date || !compareTo) return false;

  return new Date(date).getTime() < new Date(compareTo).getTime();
}

export function joinNonEmpty(
  values: (string | null | undefined)[],
  separator: string = ", ",
) {
  return values.filter((value) => value && value.trim() !== "").join(separator);
}

export function getInitials(
  firstName?: string | null,
  lastName?: string | null,
) {
  return `${firstName?.charAt(0) ?? ""}${lastName?.charAt(0) ?? ""}`.toUpperCase();
}

export function isPastDate(date?: string | Date | null) {
  if (!date) return false;

  return new Date(date).getTime() < Date.now();
}

export function isShallowEqual(first: object, second: object) {
  const firstEntries = Object.entries(first);

  return (
    firstEntries.length === Object.keys(second).length &&
    firstEntries.every(
      ([key, value]) => (second as Record<string, unknown>)[key] === value,
    )
  );
}

export function splitKeywords(value: string): string[] {
  return value
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);
}

export function joinKeywords(keywords: string[]): string {
  return keywords.join(", ");
}

export function camelCaseToTitle(value: string): string {
  return capitalize(value.replace(/([a-z0-9])([A-Z])/g, "$1 $2"));
}

export function getFileNameFromContentDisposition(
  header: string | null,
  fallback: string,
): string {
  const encodedFileName = header?.match(/filename\*=UTF-8''([^;]+)/i)?.[1];

  if (encodedFileName) {
    return decodeURIComponent(encodedFileName);
  }

  return header?.match(/filename="?([^";]+)"?/i)?.[1] ?? fallback;
}
