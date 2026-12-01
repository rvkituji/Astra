type StepIndicatorProps = {
  step: number;
  currentStep: number;
  onClick: () => void;
};

export default function StepIndicator({
  step,
  currentStep,
  onClick,
}: StepIndicatorProps) {
  const active = currentStep === step;
  const completed = currentStep > step;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Go to step ${step}`}
      aria-current={active ? "step" : undefined}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all duration-200 ${
        active || completed
          ? "border-[#a56acf] bg-[#BE94FD] text-[#261432]"
          : "border-[#E2E8F0] bg-[#34253F] text-[#FAF5FF]"
      }`}
    >
      {step}
    </button>
  );
}
