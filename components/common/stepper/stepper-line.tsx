import { Check } from "lucide-react";

import { useStepper } from "@/components/context";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

type StepperLineProps = {
  maxStep: number;
  stepLabels: string[];
  enableClick?: boolean;
  disabled?: boolean;
  validateStep?: (step: number) => Promise<boolean>;
};

export function StepperLine({
  maxStep,
  enableClick,
  stepLabels,
  disabled,
  validateStep,
}: StepperLineProps) {
  const { step: selectedStep, setStep } = useStepper();
  const steps: number[] = [...Array(maxStep + 1).keys()].slice(1);

  if (stepLabels.length < maxStep) {
    throw new Error("Provide Step labels for all steps");
  }

  return (
    <ul className="flex items-center gap-12 w-fit">
      {steps.map((step, index) => {
        const componentKey = `step-${index}`;
        const isPreviousStep = step < selectedStep;
        const isLastStep = step === maxStep;
        const isSelected = Number(step) === selectedStep;

        return (
          <li
            key={componentKey}
            className="flex flex-col items-center gap-2 relative w-7"
          >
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
            <p
              className={cn(
                "text-xs text-muted-foreground",
                isSelected && "text-foreground",
              )}
            >
              {stepLabels[Number(step) - 1]}
            </p>
            {!isLastStep && (
              <div className="absolute -translate-y-1/2 border-b-2 w-11 stepper-line__line"></div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
