"use client";

import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { ImportResult } from "@/components/common/data-transfer/import-result";
import { FileUpload } from "@/components/common/file-upload";
import { InfoTooltip } from "@/components/common/info-tooltip";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";

import { downloadDataImportTemplate } from "@/lib/api/data-transfer";
import {
  DATA_TRANSFER_CONFIG,
  DataTransferStatus,
  FILE_EXTENSION,
} from "@/lib/constants/data-transfer";
import { dataImportFileSchema } from "@/lib/schemas/data-transfer";
import { ImportModalProps } from "@/lib/types/common-components";
import { formatFileSize, getApiMessage } from "@/lib/utils";
import { isDataImportActive, useDataImport } from "@/hooks/use-data-import";
import { useFileDownload } from "@/hooks/use-file-download";

export function ImportModal({
  type,
  title,
  description,
  onImported,
  onClose,
  ...props
}: ImportModalProps) {
  const { label, maxFileSize, maxRows } = DATA_TRANSFER_CONFIG[type];
  const [file, setFile] = useState<File>();
  const [fileError, setFileError] = useState<string>();
  const notifiedImportId = useRef<string>(undefined);

  const { upload, reset, dataImport, pollError, isUploading } =
    useDataImport(type);
  const { download: downloadTemplate, isDownloading: isTemplateDownloading } =
    useFileDownload(downloadDataImportTemplate);

  const isProcessing = isDataImportActive(dataImport?.status);

  useEffect(() => {
    if (
      dataImport?.status === DataTransferStatus.COMPLETED &&
      notifiedImportId.current !== dataImport.dataImportId
    ) {
      notifiedImportId.current = dataImport.dataImportId;
      onImported?.();
    }
  }, [dataImport?.status, dataImport?.dataImportId, onImported]);

  const startOver = () => {
    reset();
    setFile(undefined);
    setFileError(undefined);
  };

  const handleClose = () => {
    if (!isProcessing || pollError) {
      startOver();
    }
    onClose();
  };

  const handleFileChange = (nextFile: File | null) => {
    setFile(nextFile ?? undefined);
    setFileError(undefined);
  };

  const handleImport = async () => {
    const result = dataImportFileSchema(maxFileSize).safeParse(file);

    if (!result.success) {
      setFileError(result.error.issues[0]?.message);
      return;
    }

    const response = await upload(result.data);

    if (!response.success) {
      toast.error(getApiMessage(response));
    }
  };

  return (
    <Modal
      {...props}
      onClose={handleClose}
      isDissmissable={!isUploading}
      className="min-w-4xl w-8xl"
    >
      <ModalHeader
        title={title ?? `Import ${label}`}
        subtitle={
          description ??
          `Upload an ${FILE_EXTENSION.XLSX} workbook to create or update ${label.toLowerCase()}.`
        }
      />

      {!dataImport && (
        <div className="w-full overflow-hidden">
          <section className="space-y-4">
            <FileUpload
              label="Choose a file to import"
              description={`${FILE_EXTENSION.XLSX} only · up to ${formatFileSize(maxFileSize)} · at most ${maxRows} rows`}
              accept={FILE_EXTENSION.XLSX}
              file={file}
              error={fileError}
              loading={isUploading}
              required
              onFileChange={handleFileChange}
              containerClassName="w-full truncate"
            />
            <p className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
              Not sure about the format?
              <Button
                type="button"
                variant="link"
                className="h-auto p-0"
                loading={isTemplateDownloading}
                onClick={() => downloadTemplate(type)}
              >
                Download the sample template
                {!isTemplateDownloading && <Download className="size-4" />}
              </Button>
              <InfoTooltip
                label="About the sample template"
                content="The template has one sheet per table (Contacts, Emails, Phones, Employment and more) and an Instructions sheet that describes every column. Only the Contacts sheet is required. Keep the sheet names and heading row as they are; the column order does not matter. contact_key links a contact's rows across the sheets."
              />
            </p>
            <p className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
              How are existing {label.toLowerCase()} handled?
              <InfoTooltip
                label={`How existing ${label.toLowerCase()} are handled`}
                content="Each row is matched to an existing contact by its contact_key, email, phone or LinkedIn URL. A matched contact only gets its empty fields filled in, existing values are never overwritten. A row with no match creates a new contact. The same file cannot be uploaded twice."
              />
            </p>
          </section>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={isUploading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleImport}
              loading={isUploading}
              disabled={!file}
            >
              Import
            </Button>
          </DialogFooter>
        </div>
      )}

      {dataImport && isProcessing && (
        <section
          aria-live="polite"
          className="flex flex-col items-center gap-3 py-10 text-center"
        >
          <Spinner className="size-8 text-primary" />
          <p className="flex items-center gap-1 font-medium">
            Importing {dataImport.fileName}…
            <InfoTooltip
              label="About the running import"
              content="The import runs on the server. Closing this window does not stop it, and the list refreshes when it finishes."
            />
          </p>
          <p className="text-sm text-muted-foreground">
            {pollError ??
              "This can take up to a minute. You can close this window, the import keeps running."}
          </p>
        </section>
      )}

      {dataImport && !isProcessing && (
        <>
          <ImportResult dataImport={dataImport} />
          <DialogFooter>
            <Button variant="outline" onClick={startOver}>
              Import another file
            </Button>
            <Button onClick={handleClose}>Done</Button>
          </DialogFooter>
        </>
      )}
    </Modal>
  );
}
