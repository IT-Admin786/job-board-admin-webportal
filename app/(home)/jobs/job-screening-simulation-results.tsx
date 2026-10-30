"use client";

import { CircleCheck, CircleX } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { JobScreeningSimulationResult } from "@/lib/schemas/jobs-and-applications";
import { cn } from "@/lib/utils";
import {
  getJobScreeningAnswerLabel,
  getJobScreeningIdealAnswerLabel,
} from "@/lib/utils/jobs-and-applications";

interface JobScreeningSimulationResultsProps {
  result: JobScreeningSimulationResult;
}

export function JobScreeningSimulationResults({
  result,
}: JobScreeningSimulationResultsProps) {
  const { results, matchedCount, totalCount, score, isShortlisted } = result;
  const missedDealBreakerCount = results.filter(
    ({ question, isMatch }) => question.isEssential && !isMatch,
  ).length;

  return (
    <div className="space-y-4">
      <section
        aria-label="Simulation outcome"
        className={cn(
          "flex items-start gap-3 rounded-lg border p-5",
          isShortlisted
            ? "border-success/30 bg-success/5"
            : "border-destructive/30 bg-destructive/5",
        )}
      >
        {isShortlisted ? (
          <CircleCheck size={22} className="shrink-0 text-success" />
        ) : (
          <CircleX size={22} className="shrink-0 text-destructive" />
        )}
        <div className="min-w-0 flex-1 space-y-4">
          <div className="space-y-1">
            <p className="text-base font-semibold">
              {isShortlisted
                ? "This applicant will be shortlisted"
                : "This applicant will not be shortlisted"}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {isShortlisted
                ? "They gave the ideal answer to every deal breaker question."
                : `They did not give the ideal answer to ${missedDealBreakerCount} deal breaker ${missedDealBreakerCount === 1 ? "question" : "questions"}. Missing a deal breaker keeps an applicant off the shortlist, however well they answer the rest.`}
            </p>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t pt-4">
            <p className="text-sm text-muted-foreground">Match Score</p>
            <p className="text-xl font-semibold">{score}%</p>
            <p className="text-sm text-muted-foreground">
              {matchedCount} of {totalCount} answers match the ideal answer
            </p>
          </div>
        </div>
      </section>

      <ol className="space-y-3">
        {results.map(({ question, answer, isMatch }, index) => {
          const isMissedDealBreaker = question.isEssential && !isMatch;
          return (
            <li key={index} className="flex gap-3 rounded-lg border p-4">
              {isMatch ? (
                <CircleCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-success"
                />
              ) : (
                <CircleX
                  size={18}
                  className="mt-0.5 shrink-0 text-destructive"
                />
              )}
              <div className="min-w-0 flex-1 space-y-3">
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

                <p
                  className={cn(
                    "text-sm font-medium",
                    isMatch ? "text-success" : "text-destructive",
                  )}
                >
                  {isMatch
                    ? "Matches the ideal answer"
                    : "Does not match the ideal answer"}
                  {isMissedDealBreaker &&
                    ". Because this is a deal breaker, the applicant will not be shortlisted."}
                </p>

                <dl className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Applicant&apos;s Answer
                    </dt>
                    <dd className="text-sm">
                      {getJobScreeningAnswerLabel(question, answer)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Ideal Answer
                    </dt>
                    <dd className="text-sm">
                      {getJobScreeningIdealAnswerLabel(question)}
                    </dd>
                  </div>
                </dl>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
