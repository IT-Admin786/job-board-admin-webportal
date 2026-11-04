import z from "zod";

import {
  DataImportResultFile,
  DataTransferType,
} from "@/lib/constants/data-transfer";
import {
  dataImportApiSchema,
  dataImportIssueApiSchema,
} from "@/lib/schemas/data-transfer";

export type ApiDataImportIssue = z.infer<typeof dataImportIssueApiSchema>;

export type ApiDataImport = z.infer<typeof dataImportApiSchema>;

export type DataImportSummary = NonNullable<ApiDataImport["summary"]>;

export interface DataImportSummaryRow {
  table: string;
  counts: Record<string, number>;
}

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

export interface DataImportResultFilePayload {
  url: string;
  file: DataImportResultFile;
}
