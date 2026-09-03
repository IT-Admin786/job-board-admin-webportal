"use client";

import { createContext, ReactNode, useContext, useState } from "react";

type StepperContextType = {
  step: number;
  isInitialized: boolean;
  setStep: (step: number) => void;
  goNext: (maxStep: number) => void;
  goPrevious: () => void;
};
const StepperContext = createContext<StepperContextType>({
  step: 1,
  isInitialized: false,
  setStep: () => {},
  goNext: () => {},
  goPrevious: () => {},
});

export function StepperProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<number>(1);

  const setGivenStep = (step: number) => {
    setStep(step);
  };

  const goNext = (maxStep: number) => {
    setGivenStep(Math.min(maxStep, step + 1));
  };

  const goPrevious = () => {
    setGivenStep(Math.max(1, step - 1));
  };

  return (
    <StepperContext
      value={{
        step,
        setStep: setGivenStep,
        isInitialized: true,
        goNext,
        goPrevious,
      }}
    >
      {children}
    </StepperContext>
  );
}

export function useStepper() {
  return useContext(StepperContext);
}
