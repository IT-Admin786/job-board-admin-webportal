"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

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

  const backButton = (
    <Button type="button" variant="outline" size="lg" onClick={onExit}>
      <ArrowLeft size={16} />
      Back to Questions
    </Button>
  );

  return (
    <section
      aria-label="Simulate screening questions"
      className="col-span-12 space-y-4"
    >
      <Separator />
      <header>
        <h3 className="text-base font-medium">
          {result ? "Simulation Outcome" : "Simulate Questions"}
        </h3>
        <p className="text-sm text-muted-foreground">
          {result
            ? "Here is how an applicant who gave these answers would be screened for this job."
            : "Fill in the answers an applicant might give. When you finish, you will see whether that applicant would be shortlisted, and why. Nothing you enter here is saved or sent to anyone."}
        </p>
      </header>

      {result ? (
        <>
          <JobScreeningSimulationResults result={result} />
          <footer className="flex flex-wrap justify-end gap-2">
            {backButton}
            <Button type="button" size="lg" onClick={onRunAgain}>
              <RotateCcw size={16} />
              Try Different Answers
            </Button>
          </footer>
        </>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          <footer className="flex flex-wrap justify-end gap-2">
            {backButton}
            <Button type="submit" size="lg">
              See the Outcome
            </Button>
          </footer>
        </form>
      )}
    </section>
  );
}
