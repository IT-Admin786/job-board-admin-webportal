import z from "zod";

import {
  DataTransferStatus,
  DataTransferType,
  XLSX_FILE_EXTENSION,
} from "@/lib/constants/data-transfer";
import { dateSchema, idSchema } from "@/lib/schemas/common";
import { formatFileSize } from "@/lib/utils";

export function dataImportFileSchema(maxFileSize: number) {
  return z
    .file("File is required.")
    .refine(
      (file) => file.name.toLowerCase().endsWith(XLSX_FILE_EXTENSION),
      `Only ${XLSX_FILE_EXTENSION} files are supported.`,
    )
    .refine(
      (file) => file.size <= maxFileSize,
      `File must be ${formatFileSize(maxFileSize)} or smaller.`,
    );
}

export const dataImportIssueApiSchema = z.object({
  sheet: z.string(),
  row: z.number(),
  column: z.string().nullish(),
  key: z.string().nullish(),
  message: z.string(),
});

export const dataImportApiSchema = z.object({
  dataImportId: idSchema({ name: "Data Import" }),
  type: z.enum(DataTransferType),
  fileName: z.string(),
  fileSize: z.number(),
  status: z.enum(DataTransferStatus),
  totalRows: z.number(),
  issueCount: z.number(),
  summary: z.record(z.string(), z.record(z.string(), z.number())).nullish(),
  issues: z.array(dataImportIssueApiSchema).nullish(),
  failureReason: z.string().nullish(),
  startedAt: dateSchema({ required: false }),
  finishedAt: dateSchema({ required: false }),
});
