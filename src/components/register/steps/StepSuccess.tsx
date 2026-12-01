type Props = {
  onRestart: () => void;
};

export default function StepSuccess({ onRestart }: Props) {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#BE94FD] text-3xl text-[#261432]">
        ✓
      </div>

      <h2 className="mt-6 text-2xl font-bold text-[#F4EDFF]">
        You're all set!
      </h2>

      <p className="mt-3 max-w-[280px] text-sm text-[#FAF5FF]">
        Your Astra registration has been completed successfully.
      </p>

      <button
        type="button"
        onClick={onRestart}
        className="mt-7 h-11 rounded-lg border border-[#BE94FD] bg-gradient-to-r from-[#8f47ca] via-[#c4a2e1] to-[#6e44d2] px-8 text-sm font-bold text-[#261432] transition-all hover:brightness-110"
      >
        Start again
      </button>
    </div>
  );
}
