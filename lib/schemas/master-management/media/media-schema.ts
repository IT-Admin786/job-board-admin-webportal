import z from "zod";

import {
  MEDIA_ACCEPTED_MIME_TYPES,
  MEDIA_ALT_TEXT_MAX_LENGTH,
  MEDIA_MAX_FILE_SIZE_BYTES,
} from "@/lib/constants/master-management";
import { MediaType } from "@/lib/types/master-management";
import { formatFileSize } from "@/lib/utils";

export const mediaTypeSchema = z.enum([MediaType.IMAGE, MediaType.VIDEO]);

const altTextSchema = z
  .string()
  .trim()
  .max(
    MEDIA_ALT_TEXT_MAX_LENGTH,
    `Alt Text must be at most ${MEDIA_ALT_TEXT_MAX_LENGTH} characters.`,
  );

export const mediaUploadSchema = z.object({
  file: z
    .instanceof(File)
    .nullable()
    .superRefine((file, ctx) => {
      if (!file) {
        ctx.addIssue({ code: "custom", message: "File is required." });
        return;
      }
      if (!MEDIA_ACCEPTED_MIME_TYPES.includes(file.type)) {
        ctx.addIssue({ code: "custom", message: "Unsupported file type." });
      }
      if (file.size > MEDIA_MAX_FILE_SIZE_BYTES) {
        ctx.addIssue({
          code: "custom",
          message: `File must be ${formatFileSize(MEDIA_MAX_FILE_SIZE_BYTES)} or smaller.`,
        });
      }
    }),
  altText: altTextSchema,
});

export type MediaUploadFormValues = z.infer<typeof mediaUploadSchema>;

export const mediaUploadDefaultValues: MediaUploadFormValues = {
  file: null,
  altText: "",
};

export const mediaUpdateSchema = z.object({
  altText: altTextSchema,
});

export type MediaUpdateFormValues = z.infer<typeof mediaUpdateSchema>;

export const mediaUpdateDefaultValues: MediaUpdateFormValues = {
  altText: "",
};

export const mediaApiSchema = z.object({
  mediaId: z.string(),
  fileName: z.string(),
  fileUrl: z.string(),
  mediaType: mediaTypeSchema,
  mimeType: z.string().nullable(),
  fileSize: z.number().nullable(),
  altText: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
});

export const mediaApiDataSchema = z.array(mediaApiSchema);

export type Media = z.infer<typeof mediaApiSchema>;
