type StepLineProps = {
  active: boolean;
};

export default function StepLine({ active }: StepLineProps) {
  return (
    <div
      className={`mx-2 h-[2px] flex-1 transition-colors duration-300 ${
        active ? "bg-[#BE94FD]" : "bg-[#34253F]"
      }`}
    />
  );
}
