export enum DataTransferType {
  CONTACTS = "contacts",
}

export enum DataTransferStatus {
  PENDING = "pending",
  PROCESSING = "processing",
  COMPLETED = "completed",
  FAILED = "failed",
}

export enum FILE_EXTENSION {
  XLSX = ".xlsx",
}

export enum DataImportResultFile {
  IMPORTED = "imported",
  ERROR = "error",
}

export const DATA_IMPORT_RESULT_FILE_CONFIG: Record<
  DataImportResultFile,
  { label: string; fileName: string; description: string }
> = {
  [DataImportResultFile.IMPORTED]: {
    label: "Imported rows",
    fileName: "imported-rows.xlsx",
    description: "Every row that was imported, linked to its record.",
  },
  [DataImportResultFile.ERROR]: {
    label: "Rows with errors",
    fileName: "rows-with-errors.xlsx",
    description: "Fix the rows in this file and import it again.",
  },
};

export const DATA_IMPORT_POLL_INTERVAL = 2000;

export const DATA_IMPORT_ACTIVE_STATUSES: DataTransferStatus[] = [
  DataTransferStatus.PENDING,
  DataTransferStatus.PROCESSING,
];

export const DATA_TRANSFER_STATUS_BADGE_VARIANTS = {
  [DataTransferStatus.PENDING]: "secondary",
  [DataTransferStatus.PROCESSING]: "secondary",
  [DataTransferStatus.COMPLETED]: "success",
  [DataTransferStatus.FAILED]: "destructive",
} as const;

export const DATA_TRANSFER_CONFIG: Record<
  DataTransferType,
  {
    label: string;
    maxFileSize: number;
    maxRows: number;
  }
> = {
  [DataTransferType.CONTACTS]: {
    label: "Contacts",
    maxFileSize: 5 * 1024 * 1024,
    maxRows: 3000,
  },
};
