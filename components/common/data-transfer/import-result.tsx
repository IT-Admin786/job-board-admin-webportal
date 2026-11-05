import { ColumnDef } from "@tanstack/react-table";
import { CircleAlert } from "lucide-react";

import { CommonTable } from "@/components/common/common-table";
import { ImportResultFiles } from "@/components/common/data-transfer/import-result-files";
import { InfoTooltip } from "@/components/common/info-tooltip";
import { Badge } from "@/components/ui/badge";

import {
  DATA_TRANSFER_STATUS_BADGE_VARIANTS,
  DataTransferStatus,
} from "@/lib/constants/data-transfer";
import {
  ApiDataImport,
  ApiDataImportIssue,
  DataImportSummary,
  DataImportSummaryRow,
} from "@/lib/types/api";
import { camelCaseToTitle, capitalize } from "@/lib/utils";
import { useTable } from "@/hooks/use-table";

interface ImportResultProps {
  dataImport: ApiDataImport;
}

export function ImportResult({ dataImport }: ImportResultProps) {
  const { status, fileName, totalRows, issueCount, failureReason } = dataImport;
  const issues = dataImport.issues ?? [];

  return (
    <section className="space-y-6 overflow-hidden">
      <header className="flex flex-wrap items-center gap-3">
        <Badge variant={DATA_TRANSFER_STATUS_BADGE_VARIANTS[status]}>
          {capitalize(status)}
        </Badge>
        <p className="truncate text-sm font-medium">{fileName}</p>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          {totalRows} rows - {issueCount} issues
          <InfoTooltip
            label="About rows and issues"
            content="Rows is the number of rows in the main sheet. Issues is the number of problems found across all sheets; a row with a problem is not imported."
          />
        </p>
      </header>

      {status === DataTransferStatus.FAILED && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive bg-destructive/10 p-3 text-sm text-destructive"
        >
          <CircleAlert className="size-4 shrink-0" />
          {failureReason ?? "The import failed."}
        </p>
      )}

      <ImportResultFiles dataImport={dataImport} />

      {dataImport.summary && <ImportSummary summary={dataImport.summary} />}

      {issues.length > 0 && (
        <ImportIssues issues={issues} issueCount={issueCount} />
      )}
    </section>
  );
}

function getSummaryMetrics(summary: DataImportSummary) {
  const metrics = new Set<string>();

  for (const counts of Object.values(summary)) {
    for (const metric of Object.keys(counts)) metrics.add(metric);
  }

  return [...metrics];
}

function getSummaryColumns(
  metrics: string[],
): ColumnDef<DataImportSummaryRow>[] {
  return [
    {
      id: "table",
      header: "Table",
      cell: ({ row }) => (
        <span className="font-medium">
          {camelCaseToTitle(row.original.table)}
        </span>
      ),
    },
    ...metrics.map((metric): ColumnDef<DataImportSummaryRow> => ({
      id: metric,
      header: camelCaseToTitle(metric),
      cell: ({ row }) => row.original.counts[metric] ?? "-",
    })),
  ];
}

interface ImportSummaryProps {
  summary: DataImportSummary;
}

function ImportSummary({ summary }: ImportSummaryProps) {
  const rows = Object.entries(summary).map(([table, counts]) => ({
    table,
    counts,
  }));
  const columns = getSummaryColumns(getSummaryMetrics(summary));
  const table = useTable<DataImportSummaryRow>(rows, columns);

  return (
    <section className="space-y-2">
      <h3 className="flex items-center gap-1 text-sm font-semibold">
        Summary
        <InfoTooltip
          label="About the summary"
          content="Counts per sheet. In File: rows in the sheet. Created: new records. Updated: existing records whose empty fields were filled in. Unchanged: existing records with nothing to fill in. Skipped: rows that were not imported, they are in the Rows with errors file."
        />
      </h3>
      <CommonTable<DataImportSummaryRow> table={table} />
    </section>
  );
}

function getIssueColumns(): ColumnDef<ApiDataImportIssue>[] {
  return [
    { accessorKey: "sheet", header: "Sheet" },
    { accessorKey: "row", header: "Row" },
    {
      id: "column",
      header: "Column",
      cell: ({ row }) => row.original.column ?? "-",
    },
    { id: "key", header: "Key", cell: ({ row }) => row.original.key ?? "-" },
    {
      id: "message",
      header: "Message",
      cell: ({ row }) => (
        <span className="whitespace-normal">{row.original.message}</span>
      ),
    },
  ];
}

interface ImportIssuesProps {
  issues: ApiDataImportIssue[];
  issueCount: number;
}

function ImportIssues({ issues, issueCount }: ImportIssuesProps) {
  const table = useTable<ApiDataImportIssue>(issues, getIssueColumns());

  return (
    <section className="space-y-2">
      <h3 className="flex items-center gap-1 text-sm font-semibold">
        Issues
        <InfoTooltip
          label="About the issues"
          content="Row is the row number in Excel, where row 1 is the heading row. Key is the row's key column, e.g. contact_key. Only the first 1000 issues are listed, download Rows with errors to get all of them."
        />
      </h3>
      {issueCount > issues.length && (
        <p className="text-xs text-muted-foreground">
          Showing the first {issues.length} of {issueCount} issues.
        </p>
      )}
      <CommonTable<ApiDataImportIssue>
        table={table}
        className="max-h-80 overflow-auto"
      />
    </section>
  );
}
