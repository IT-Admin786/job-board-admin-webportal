import { JOB_SCREENING_QUESTION_MODAL_STEPS } from "@/lib/constants/jobs-and-applications";
import { cn } from "@/lib/utils";

interface JobScreeningQuestionStepIndicatorProps {
  step: number;
}

export function JobScreeningQuestionStepIndicator({
  step,
}: JobScreeningQuestionStepIndicatorProps) {
  const totalSteps = JOB_SCREENING_QUESTION_MODAL_STEPS.length;

  return (
    <nav aria-label="Progress" className="flex flex-col gap-2">
      <p className="text-sm font-medium text-muted-foreground">
        Step {step} of {totalSteps}
      </p>
      <ol className="grid grid-cols-3 gap-2">
        {JOB_SCREENING_QUESTION_MODAL_STEPS.map(({ label }, index) => {
          const stepNumber = index + 1;
          const isReached = stepNumber <= step;
          return (
            <li
              key={label}
              aria-current={stepNumber === step ? "step" : undefined}
              className="flex flex-col gap-1.5"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full bg-muted transition-colors duration-500",
                  isReached && "bg-primary",
                )}
              />
              <span
                className={cn(
                  "text-sm text-muted-foreground",
                  stepNumber === step && "font-medium text-foreground",
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
