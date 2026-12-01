type Props = {
  currentStep: number;
  onNext: () => void;
  onBack: () => void;
  onFinish: () => void;
};

export default function RegisterActions({
  currentStep,
  onNext,
  onBack,
  onFinish,
}: Props) {
  return (
    <div className="mt-5 flex w-full gap-3">
      {currentStep > 1 && (
        <button
          type="button"
          onClick={onBack}
          className="h-11 flex-1 rounded-lg border border-[#BE94FD] bg-[#34253F] text-sm font-bold text-[#FAF5FF] transition-all duration-200 hover:bg-[#49345C] active:scale-[0.98]"
        >
          ← Back
        </button>
      )}

      <button
        type="button"
        onClick={currentStep === 3 ? onFinish : onNext}
        className="h-11 flex-1 rounded-lg border border-[#BE94FD] bg-gradient-to-r from-[#8f47ca] via-[#c4a2e1] to-[#6e44d2] text-sm font-bold text-[#261432] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
      >
        {currentStep === 3 ? "Finish →" : "Continue →"}
      </button>
    </div>
  );
}
    