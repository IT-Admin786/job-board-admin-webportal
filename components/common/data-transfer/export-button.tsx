"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

import { downloadDataExport } from "@/lib/api/data-transfer";
import { DataTransferType } from "@/lib/constants/data-transfer";
import { useFileDownload } from "@/hooks/use-file-download";

interface ExportButtonProps extends Omit<
  React.ComponentProps<typeof Button>,
  "onClick" | "loading" | "children" | "type"
> {
  type: DataTransferType;
  query?: Record<string, string>;
  label?: string;
}

export function ExportButton({
  type,
  query,
  label = "Export",
  variant = "outline",
  ...props
}: ExportButtonProps) {
  const { download, isDownloading } = useFileDownload(downloadDataExport);

  return (
    <Button
      variant={variant}
      loading={isDownloading}
      onClick={() => download({ type, query })}
      {...props}
    >
      {label}
      {!isDownloading && <Download className="size-4" />}
    </Button>
  );
}
