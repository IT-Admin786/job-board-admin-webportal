"use client";

import { Download } from "lucide-react";

import { InfoTooltip } from "@/components/common/info-tooltip";
import { Button } from "@/components/ui/button";

import { downloadDataImportResultFile } from "@/lib/api/data-transfer";
import {
  DATA_IMPORT_RESULT_FILE_CONFIG,
  DataImportResultFile,
} from "@/lib/constants/data-transfer";
import { ApiDataImport } from "@/lib/types/api";
import { useFileDownload } from "@/hooks/use-file-download";

interface ImportResultFilesProps {
  dataImport: ApiDataImport;
}

export function ImportResultFiles({ dataImport }: ImportResultFilesProps) {
  const { importedFileUrl, importedRows, errorFileUrl, errorRows } = dataImport;

  if (!importedFileUrl && !errorFileUrl) return null;

  return (
    <section className="space-y-2">
      <h3 className="flex items-center gap-1 text-sm font-semibold">
        Result files
        <InfoTooltip
          label="About the result files"
          content="Both files have the same sheets as the file you uploaded. Imported rows holds the rows that were saved. Rows with errors holds the rest, with an error_message column: fix them and upload that file again. Rows already imported are not in it, so nothing is imported twice."
        />
      </h3>
      <ul className="divide-y rounded-lg border">
        {importedFileUrl && (
          <ImportResultFileItem
            url={importedFileUrl}
            file={DataImportResultFile.IMPORTED}
            rows={importedRows}
          />
        )}
        {errorFileUrl && (
          <ImportResultFileItem
            url={errorFileUrl}
            file={DataImportResultFile.ERROR}
            rows={errorRows}
          />
        )}
      </ul>
    </section>
  );
}

interface ImportResultFileItemProps {
  url: string;
  file: DataImportResultFile;
  rows: number;
}

function ImportResultFileItem({ url, file, rows }: ImportResultFileItemProps) {
  const { label, description } = DATA_IMPORT_RESULT_FILE_CONFIG[file];
  const { download, isDownloading } = useFileDownload(
    downloadDataImportResultFile,
  );

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 p-3">
      <div className="space-y-1">
        <p className="text-sm font-medium">
          {label} ({rows})
        </p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Button
        variant="outline"
        size="sm"
        loading={isDownloading}
        onClick={() => download({ url, file })}
      >
        Download
        {!isDownloading && <Download className="size-4" />}
      </Button>
    </li>
  );
}
