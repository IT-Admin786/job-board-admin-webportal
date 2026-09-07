import { ReactNode } from "react";

import { useStepper } from "@/components/context";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

type StepperNavigationProps = {
  maxStep: number;
  nextLabel?: ReactNode;
  saveLabel?: ReactNode;
  className?: string;
  validateNext?: (step: number) => Promise<boolean>;
  isLoading?: boolean;
};

export function StepperNavigation({
  maxStep,
  nextLabel,
  saveLabel,
  className,
  validateNext,
  isLoading,
}: StepperNavigationProps) {
  const { step, goNext, goPrevious, isInitialized } = useStepper();

  if (!isInitialized) {
    throw new Error("StepperNavigation must be used within StepperProvider");
  }

  const isLastStep = step === maxStep;

  const nextButtonLabel = isLastStep
    ? (saveLabel ?? "Save")
    : (nextLabel ?? "Next");

  const handleNext = async () => {
    if (validateNext) {
      const isValid = await validateNext(step);
      if (!isValid) return;
    }
    goNext(maxStep);
  };

  return (
    <div
      className={cn(
        "flex py-3 justify-end",
        step > 1 && "justify-between",
        className,
      )}
    >
      {step > 1 && (
        <Button loading={isLoading} variant="secondary" onClick={goPrevious}>
          Previous
        </Button>
      )}
      <Button loading={isLoading} onClick={handleNext}>
        {nextButtonLabel}
      </Button>
    </div>
  );
}
