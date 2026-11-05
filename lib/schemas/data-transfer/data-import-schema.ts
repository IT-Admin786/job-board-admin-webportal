import z from "zod";

import {
  DataTransferStatus,
  DataTransferType,
  FILE_EXTENSION,
} from "@/lib/constants/data-transfer";
import {
  dateSchema,
  idSchema,
  stringSchema,
  urlSchema,
} from "@/lib/schemas/common";
import { formatFileSize } from "@/lib/utils";

export function dataImportFileSchema(maxFileSize: number) {
  return z
    .file("File is required.")
    .refine(
      (file) => file.name.toLowerCase().endsWith(FILE_EXTENSION.XLSX),
      `Only ${FILE_EXTENSION.XLSX} files are supported.`,
    )
    .refine(
      (file) => file.size <= maxFileSize,
      `File must be ${formatFileSize(maxFileSize)} or smaller.`,
    );
}

export const dataImportIssueApiSchema = z.object({
  sheet: stringSchema(),
  row: z.number(),
  column: stringSchema().nullish(),
  key: stringSchema().nullish(),
  message: stringSchema(),
});

export const dataImportApiSchema = z.object({
  dataImportId: idSchema({ name: "Data Import" }),
  type: z.enum(DataTransferType),
  fileName: stringSchema(),
  fileSize: z.number(),
  status: z.enum(DataTransferStatus),
  totalRows: z.number(),
  issueCount: z.number(),
  importedRows: z.number(),
  errorRows: z.number(),
  importedFileUrl: urlSchema({ name: "Imported File URL" }),
  errorFileUrl: urlSchema({ name: "Error File URL" }),
  summary: z
    .record(stringSchema(), z.record(stringSchema(), z.number()))
    .nullish(),
  issues: z.array(dataImportIssueApiSchema).nullish(),
  failureReason: stringSchema().nullish(),
  startedAt: dateSchema({ required: false }),
  finishedAt: dateSchema({ required: false }),
});
