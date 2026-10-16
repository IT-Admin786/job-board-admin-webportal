import z from "zod";

import {
  MEDIA_ALT_TEXT_MAX_LENGTH,
  MEDIA_MAX_FILE_SIZES,
  MediaMimeType,
} from "@/lib/constants/master-management";
import { MediaType } from "@/lib/types/master-management";
import { formatFileSize } from "@/lib/utils";

export const mediaTypeSchema = z.enum([
  MediaType.IMAGE,
  MediaType.VIDEO,
  MediaType.DOCUMENT,
  MediaType.TEXT,
]);

const altTextSchema = z
  .string()
  .trim()
  .max(
    MEDIA_ALT_TEXT_MAX_LENGTH,
    `Alt Text must be at most ${MEDIA_ALT_TEXT_MAX_LENGTH} characters.`,
  );

const mediaFileSchema = z
  .file()
  .mime(Object.values(MediaMimeType), "Unsupported file type.")
  .superRefine((file, ctx) => {
    const mimeType = Object.values(MediaMimeType).find(
      (type) => type === file.type,
    );
    const maxSize = mimeType && MEDIA_MAX_FILE_SIZES[mimeType];

    if (maxSize && file.size > maxSize) {
      ctx.addIssue({
        code: "custom",
        message: `File must be ${formatFileSize(maxSize)} or smaller.`,
      });
    }
  });

export const mediaUploadSchema = z.object({
  file: mediaFileSchema
    .nullable()
    .refine((file) => file !== null, "File is required."),
  altText: altTextSchema,
});

export type MediaUploadFormInput = z.input<typeof mediaUploadSchema>;

export type MediaUploadFormValues = z.output<typeof mediaUploadSchema>;

export const mediaUploadDefaultValues: MediaUploadFormInput = {
  file: null,
  altText: "",
};

export const mediaUpdateSchema = z.object({
  file: mediaFileSchema.nullable(),
  altText: altTextSchema,
});

export type MediaUpdateFormValues = z.infer<typeof mediaUpdateSchema>;

export const mediaUpdateDefaultValues: MediaUpdateFormValues = {
  file: null,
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
