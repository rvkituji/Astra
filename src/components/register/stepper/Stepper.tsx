
"use client";

import StepIndicator from "./StepIndicator";
import StepLine from "./StepLine";

type StepperProps = {
  currentStep: number;
  onStepChange: (step: number) => void;
};

export default function Stepper({
  currentStep,
  onStepChange,
}: StepperProps) {
  return (
    <div className="flex w-full items-center justify-between">
      {[1, 2, 3].map((step, index) => (
        <div key={step} className="flex flex-1 items-center last:flex-none">
          <StepIndicator
            step={step}
            currentStep={currentStep}
            onClick={() => onStepChange(step)}
          />

          {index < 2 && (
            <StepLine active={currentStep > step} />
          )}
        </div>
      ))}
    </div>
  );
}
