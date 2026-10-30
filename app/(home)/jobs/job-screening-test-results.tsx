"use client";

import { CircleCheck, CircleX } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { JobScreeningTestResult } from "@/lib/schemas/jobs-and-applications";
import { cn } from "@/lib/utils";
import {
  getJobScreeningAnswerLabel,
  getJobScreeningIdealAnswerLabel,
} from "@/lib/utils/jobs-and-applications";

interface JobScreeningTestResultsProps {
  result: JobScreeningTestResult;
}

export function JobScreeningTestResults({
  result,
}: JobScreeningTestResultsProps) {
  const { results, passedCount, totalCount, score, isShortlisted } = result;

  return (
    <div className="space-y-4">
      <section
        aria-label="Test summary"
        className={cn(
          "flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4",
          isShortlisted
            ? "border-success/30 bg-success/5"
            : "border-destructive/30 bg-destructive/5",
        )}
      >
        <div>
          <p className="text-sm text-muted-foreground">Your score</p>
          <p className="text-2xl font-semibold">
            {score}%
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {passedCount} of {totalCount} questions passed
            </span>
          </p>
        </div>
        <Badge variant={isShortlisted ? "success" : "destructive"}>
          {isShortlisted ? "Shortlisted" : "Not Shortlisted"}
        </Badge>
      </section>

      {!isShortlisted && (
        <p className="text-sm text-muted-foreground">
          Failing any deal breaker question removes a candidate from the
          shortlist.
        </p>
      )}

      <ol className="space-y-3">
        {results.map(({ question, answer, isPassed }, index) => (
          <li key={index} className="flex gap-3 rounded-lg border p-4">
            {isPassed ? (
              <CircleCheck
                size={18}
                className="mt-0.5 shrink-0 text-success"
                aria-label="Passed"
              />
            ) : (
              <CircleX
                size={18}
                className="mt-0.5 shrink-0 text-destructive"
                aria-label="Failed"
              />
            )}
            <div className="min-w-0 flex-1 space-y-2">
              <header className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium">
                  {index + 1}. {question.question}
                </p>
                {question.isEssential && (
                  <Badge variant="secondary" className="shrink-0 text-xs">
                    Deal Breaker
                  </Badge>
                )}
              </header>
              <dl className="grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-muted-foreground">Your Answer</dt>
                  <dd>{getJobScreeningAnswerLabel(question, answer)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">
                    Ideal Answer
                  </dt>
                  <dd>{getJobScreeningIdealAnswerLabel(question)}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
