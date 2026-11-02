import { Check } from "lucide-react";

import { useStepper } from "@/components/context";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

type StepperLineProps = {
  maxStep: number;
  stepLabels: string[];
  enableClick?: boolean;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  className?: string;
  validateStep?: (step: number) => Promise<boolean>;
};

export function StepperLine({
  maxStep,
  enableClick,
  stepLabels,
  disabled,
  orientation = "horizontal",
  className,
  validateStep,
}: StepperLineProps) {
  const { step: selectedStep, setStep } = useStepper();
  const steps: number[] = [...Array(maxStep + 1).keys()].slice(1);
  const isVertical = orientation === "vertical";

  if (stepLabels.length < maxStep) {
    throw new Error("Provide Step labels for all steps");
  }

  return (
    <ul
      className={cn(
        "flex w-fit",
        isVertical ? "flex-col" : "items-center gap-12",
        className,
      )}
    >
      {steps.map((step, index) => {
        const componentKey = `step-${index}`;
        const isPreviousStep = step < selectedStep;
        const isLastStep = step === maxStep;
        const isSelected = Number(step) === selectedStep;

        const stepButton = (
          <Button
            variant={isPreviousStep ? "default" : "outline"}
            size="icon-sm"
            className={cn(
              "rounded-full ",
              !enableClick && "hover:bg-card",
              enableClick && "cursor-pointer",
              !isPreviousStep &&
                "border-border-muted border-2 text-muted-foreground font-normal",
              isPreviousStep && "hover:bg-primary",
              isSelected &&
                "border-primary text-primary dark:border-primary dark:text-primary font-bold",
            )}
            disabled={
              (!enableClick && Number(step) !== selectedStep) || disabled
            }
            onClick={async () => {
              if (enableClick) {
                const isValid =
                  selectedStep > step
                    ? true
                    : await validateStep?.(selectedStep);
                if (isValid === undefined || isValid) setStep(step);
              }
            }}
          >
            {isPreviousStep ? <Check /> : step}
          </Button>
        );

        const stepLabel = (
          <p
            className={cn(
              "text-xs text-muted-foreground",
              isVertical && "pt-1.5 text-sm",
              isVertical && !isLastStep && "pb-8",
              isSelected && "text-foreground",
              isVertical && isSelected && "font-medium",
            )}
          >
            {stepLabels[Number(step) - 1]}
          </p>
        );

        if (isVertical) {
          return (
            <li key={componentKey} className="flex gap-3">
              <div className="flex flex-col items-center">
                {stepButton}
                {!isLastStep && (
                  <div
                    className={cn(
                      "my-1 w-0.5 flex-1 bg-border",
                      isPreviousStep && "bg-primary",
                    )}
                  />
                )}
              </div>
              {stepLabel}
            </li>
          );
        }

        return (
          <li
            key={componentKey}
            className="flex flex-col items-center gap-2 relative w-7"
          >
            {stepButton}
            {stepLabel}
            {!isLastStep && (
              <div className="absolute -translate-y-1/2 border-b-2 w-11 stepper-line__line"></div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
