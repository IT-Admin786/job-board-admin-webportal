import z from "zod";

import { DataTransferType } from "@/lib/constants/data-transfer";
import {
  dataImportApiSchema,
  dataImportIssueApiSchema,
} from "@/lib/schemas/data-transfer";

export type ApiDataImportIssue = z.infer<typeof dataImportIssueApiSchema>;

export type ApiDataImport = z.infer<typeof dataImportApiSchema>;

export interface DownloadedFile {
  blob: Blob;
  fileName: string;
}

export interface DataImportUploadPayload {
  type: DataTransferType;
  file: File;
}

export interface DataExportPayload {
  type: DataTransferType;
  query?: Record<string, string>;
}
