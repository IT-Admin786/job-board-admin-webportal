"use client";

import { useStepper } from "@/components/context";

type StepperStepsProps = {
  steps: React.ReactNode[];
  stepLength: number;
};
export function StepperSteps({ steps, stepLength }: StepperStepsProps) {
  const { step, isInitialized } = useStepper();

  if (!isInitialized) {
    throw new Error("StepperCurrentStep: Stepper is not initialized");
  }

  if (steps.length !== stepLength) {
    throw new Error("Please provide step react components for each step");
  }

  const StepNode = steps[Math.max(0, step - 1)];

  return StepNode;
}
