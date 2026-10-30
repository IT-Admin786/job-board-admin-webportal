"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { JobScreeningTestQuestion } from "@/app/(home)/jobs/job-screening-test-question";
import { JobScreeningTestResults } from "@/app/(home)/jobs/job-screening-test-results";

import {
  getJobScreeningTestDefaultValues,
  JobScreeningQuestion,
  JobScreeningTestResult,
  jobScreeningTestSchema,
  JobScreeningTest as JobScreeningTestValues,
} from "@/lib/schemas/jobs-and-applications";
import { getJobScreeningTestResult } from "@/lib/utils/jobs-and-applications";

interface JobScreeningTestProps {
  questions: JobScreeningQuestion[];
  onExit: () => void;
}

export function JobScreeningTest({ questions, onExit }: JobScreeningTestProps) {
  const [result, setResult] = useState<JobScreeningTestResult | null>(null);
  const { control, handleSubmit, reset } = useForm<JobScreeningTestValues>({
    resolver: zodResolver(jobScreeningTestSchema),
    defaultValues: getJobScreeningTestDefaultValues(questions),
  });

  const onSubmit = ({ answers }: JobScreeningTestValues) => {
    setResult(getJobScreeningTestResult(questions, answers));
  };

  const onRetake = () => {
    reset(getJobScreeningTestDefaultValues(questions));
    setResult(null);
  };

  return (
    <section
      aria-label="Test screening questions"
      className="col-span-12 space-y-4"
    >
      <header>
        <h3 className="font-medium">
          {result ? "Test Results" : "Test Screening Questions"}
        </h3>
        <p className="text-sm text-muted-foreground">
          {result
            ? "See which questions you passed and whether you would be shortlisted."
            : "Answer the questions as a candidate would to check your screening setup."}
        </p>
      </header>

      {result ? (
        <>
          <JobScreeningTestResults result={result} />
          <footer className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" onClick={onExit}>
              <ArrowLeft size={14} />
              Back to Questions
            </Button>
            <Button type="button" onClick={onRetake}>
              <RotateCcw size={14} />
              Retake Test
            </Button>
          </footer>
        </>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <ol className="space-y-3">
            {questions.map((question, index) => (
              <JobScreeningTestQuestion
                key={index}
                index={index}
                question={question}
                control={control}
              />
            ))}
          </ol>
          <footer className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" onClick={onExit}>
              <ArrowLeft size={14} />
              Back to Questions
            </Button>
            <Button type="submit">Check Answers</Button>
          </footer>
        </form>
      )}
    </section>
  );
}
