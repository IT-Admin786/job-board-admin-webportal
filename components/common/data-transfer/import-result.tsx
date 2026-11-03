import { CircleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DATA_TRANSFER_STATUS_BADGE_VARIANTS,
  DataTransferStatus,
} from "@/lib/constants/data-transfer";
import { ApiDataImport, ApiDataImportIssue } from "@/lib/types/api";
import { camelCaseToTitle, capitalize } from "@/lib/utils";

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
        <p className="text-sm text-muted-foreground">
          {totalRows} rows · {issueCount} issues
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

      {dataImport.summary && <ImportSummary summary={dataImport.summary} />}

      {issues.length > 0 && (
        <ImportIssues issues={issues} issueCount={issueCount} />
      )}
    </section>
  );
}

interface ImportSummaryProps {
  summary: NonNullable<ApiDataImport["summary"]>;
}

function ImportSummary({ summary }: ImportSummaryProps) {
  const tables = Object.entries(summary);
  const metrics = getSummaryMetrics(summary);

  return (
    <section className="space-y-2">
      <h3 className="text-sm font-semibold">Summary</h3>
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Table</TableHead>
              {metrics.map((metric) => (
                <TableHead key={metric} className="text-right">
                  {camelCaseToTitle(metric)}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {tables.map(([table, counts]) => (
              <TableRow key={table}>
                <TableCell className="font-medium">
                  {camelCaseToTitle(table)}
                </TableCell>
                {metrics.map((metric) => (
                  <TableCell key={metric} className="text-right">
                    {counts[metric] ?? "-"}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}

interface ImportIssuesProps {
  issues: ApiDataImportIssue[];
  issueCount: number;
}

function ImportIssues({ issues, issueCount }: ImportIssuesProps) {
  return (
    <section className="space-y-2">
      <h3 className="text-sm font-semibold">Issues</h3>
      {issueCount > issues.length && (
        <p className="text-xs text-muted-foreground">
          Showing the first {issues.length} of {issueCount} issues.
        </p>
      )}
      <div className="max-h-80 overflow-y-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Sheet</TableHead>
              <TableHead>Row</TableHead>
              <TableHead>Column</TableHead>
              <TableHead>Key</TableHead>
              <TableHead>Message</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {issues.map((issue, index) => (
              <TableRow key={`${issue.sheet}-${issue.row}-${index}`}>
                <TableCell>{issue.sheet}</TableCell>
                <TableCell>{issue.row}</TableCell>
                <TableCell>{issue.column ?? "-"}</TableCell>
                <TableCell>{issue.key ?? "-"}</TableCell>
                <TableCell className="whitespace-normal">
                  {issue.message}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}

function getSummaryMetrics(summary: ImportSummaryProps["summary"]) {
  const metrics = new Set<string>();

  for (const counts of Object.values(summary)) {
    for (const metric of Object.keys(counts)) metrics.add(metric);
  }

  return [...metrics];
}
