"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { JobScreeningSimulationQuestion } from "@/app/(home)/jobs/job-screening-simulation-question";
import { JobScreeningSimulationResults } from "@/app/(home)/jobs/job-screening-simulation-results";

import {
  getJobScreeningSimulationDefaultValues,
  JobScreeningQuestion,
  JobScreeningSimulationResult,
  jobScreeningSimulationSchema,
  JobScreeningSimulation as JobScreeningSimulationValues,
} from "@/lib/schemas/jobs-and-applications";
import { getJobScreeningSimulationResult } from "@/lib/utils/jobs-and-applications";

interface JobScreeningSimulationProps {
  questions: JobScreeningQuestion[];
  onExit: () => void;
}

export function JobScreeningSimulation({
  questions,
  onExit,
}: JobScreeningSimulationProps) {
  const formId = useId();
  const [result, setResult] = useState<JobScreeningSimulationResult | null>(
    null,
  );
  const { control, handleSubmit, reset } =
    useForm<JobScreeningSimulationValues>({
      resolver: zodResolver(jobScreeningSimulationSchema),
      defaultValues: getJobScreeningSimulationDefaultValues(questions),
    });

  const onSubmit = ({ answers }: JobScreeningSimulationValues) => {
    setResult(getJobScreeningSimulationResult(questions, answers));
  };

  const onRunAgain = () => {
    reset(getJobScreeningSimulationDefaultValues(questions));
    setResult(null);
  };

  return (
    <section
      aria-label="Try out screening questions"
      className="col-span-12 space-y-4"
    >
      <div className="sticky top-0 z-10 space-y-1 border-b bg-card py-3">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-base font-medium">
            {result ? "Simulation Outcome" : "Try Out Questions"}
          </h3>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={onExit}>
              <ArrowLeft size={16} />
              Back to Questions
            </Button>
            {result ? (
              <Button type="button" onClick={onRunAgain}>
                <RotateCcw size={16} />
                Try Different Answers
              </Button>
            ) : (
              <Button type="submit" form={formId}>
                See the Outcome
              </Button>
            )}
          </div>
        </header>
        <p className="text-sm text-muted-foreground">
          {result
            ? "Here is how an applicant who gave these answers would be screened for this job."
            : "Fill in the answers an applicant might give. When you finish, you will see whether that applicant would be shortlisted, and why. Nothing you enter here is saved or sent to anyone."}
        </p>
      </div>

      {result ? (
        <JobScreeningSimulationResults result={result} />
      ) : (
        <form
          id={formId}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <ol className="space-y-3">
            {questions.map((question, index) => (
              <JobScreeningSimulationQuestion
                key={index}
                index={index}
                question={question}
                control={control}
              />
            ))}
          </ol>
        </form>
      )}
    </section>
  );
}
