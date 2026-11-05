"use client";

import { Upload } from "lucide-react";
import { useState } from "react";

import { ExportButton } from "@/components/common/data-transfer/export-button";
import { ImportModal } from "@/components/common/data-transfer/import-modal";
import { Button } from "@/components/ui/button";

import { DataTransferType } from "@/lib/constants/data-transfer";
import { ImportModalProps } from "@/lib/types/common-components";

interface DataTransferActionsProps {
  type: DataTransferType;
  canImport?: boolean;
  canExport?: boolean;
  exportQuery?: Record<string, string>;
  importTitle?: ImportModalProps["title"];
  importDescription?: ImportModalProps["description"];
  onImported?: () => void;
}

export function DataTransferActions({
  type,
  canImport = true,
  canExport = true,
  exportQuery,
  importTitle,
  importDescription,
  onImported,
}: DataTransferActionsProps) {
  const [isImportOpen, setIsImportOpen] = useState(false);

  return (
    <>
      {canImport && (
        <Button variant="outline" onClick={() => setIsImportOpen(true)}>
          Import
          <Upload className="size-4" />
        </Button>
      )}
      {canExport && <ExportButton type={type} query={exportQuery} />}
      {canImport && (
        <ImportModal
          type={type}
          title={importTitle}
          description={importDescription}
          isOpen={isImportOpen}
          onClose={() => setIsImportOpen(false)}
          onImported={onImported}
        />
      )}
    </>
  );
}
