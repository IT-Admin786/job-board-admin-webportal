"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import { InfoTooltip } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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
      <Separator />
      <header className="sticky top-0 z-10 flex flex-col gap-3 border-b bg-card py-3 sm:flex-row sm:items-center sm:justify-between">
        {result ? (
          <div>
            <h3 className="text-base font-medium">Simulation Outcome</h3>
            <p className="text-sm text-muted-foreground">
              Here is how an applicant who gave these answers would be screened
              for this job.
            </p>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <h3 className="text-base font-medium">Try Out Questions</h3>
            <InfoTooltip
              content="Fill in the answers an applicant might give. When you finish, you will see whether that applicant would be shortlisted, and why. Nothing you enter here is saved or sent to anyone."
              ariaLabel="About trying out questions"
            />
          </div>
        )}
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
