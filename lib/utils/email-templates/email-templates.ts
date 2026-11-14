import { Route } from "next";

import { PATHS } from "@/lib/constants";
import {
  FIELD_CHIP_REGEX,
  TEMPLATE_PLACEHOLDER_REGEX,
} from "@/lib/constants/email-template";

export function getEmailTemplateUpdateLink(emailTemplateId: string) {
  return PATHS.TEMPLATE_MANAGEMENT.EMAIL_TEMPLATE_UPDATE.replace(
    ":id",
    emailTemplateId,
  ) as Route;
}

export function fieldChipsToPlaceholders(html: string) {
  return html.replace(
    FIELD_CHIP_REGEX,
    (_, fieldPath: string) => `{{${fieldPath}}}`,
  );
}

export function placeholdersToFieldChips(html: string) {
  return html.replace(
    TEMPLATE_PLACEHOLDER_REGEX,
    (_, fieldPath: string) =>
      `<span data-field-path="${fieldPath}" data-field-label="${fieldPath}">${fieldPath}</span>`,
  );
}

export function getPlaceholderNames(content: string) {
  const placeholderNames = [
    ...content.matchAll(TEMPLATE_PLACEHOLDER_REGEX),
    ...content.matchAll(FIELD_CHIP_REGEX),
  ].map(([, name]) => name);

  return [...new Set(placeholderNames)];
}

const PLAIN_TEXT_BLOCK_SELECTOR =
  "p, div, h1, h2, h3, h4, h5, h6, blockquote, pre, ul, ol, table, tr";

export function htmlToPlainText(html: string) {
  const htmlWithPlaceholders = fieldChipsToPlaceholders(html);

  if (typeof window === "undefined") {
    return htmlWithPlaceholders.replace(/<[^>]+>/g, " ").trim();
  }

  const { body } = new DOMParser().parseFromString(
    htmlWithPlaceholders,
    "text/html",
  );

  body.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href && link.textContent?.trim() !== href) {
      link.append(` (${href})`);
    }
  });
  body
    .querySelectorAll("br")
    .forEach((lineBreak) => lineBreak.replaceWith("\n"));
  body.querySelectorAll("li").forEach((listItem) => {
    listItem.prepend("- ");
    listItem.append("\n");
  });
  body
    .querySelectorAll(PLAIN_TEXT_BLOCK_SELECTOR)
    .forEach((block) => block.append("\n\n"));

  return (body.textContent ?? "")
    .replace(/ /g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
