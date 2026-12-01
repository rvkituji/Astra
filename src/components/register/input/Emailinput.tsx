export {};

type EmailInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function EmailInput({ value, onChange }: EmailInputProps) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-bold text-[#FAF5FF]">
        Email address
      </label>
      <input
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="you@example.com"
        className="h-11 w-full rounded-lg border border-[#CAD5E2] bg-[#34253F] px-3 text-xs text-white outline-none placeholder:text-[#cbbbd8] focus:border-[#BE94FD]"
      />
    </div>
  );
}
