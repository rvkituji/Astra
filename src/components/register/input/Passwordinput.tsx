export {};

type PasswordInputProps = {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
};

export function PasswordInput({
  label,
  value,
  placeholder,
  onChange,
}: PasswordInputProps) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-bold text-[#FAF5FF]">
        {label}
      </label>
      <input
        type="password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-lg border border-[#CAD5E2] bg-[#34253F] px-3 text-xs text-white outline-none placeholder:text-[#cbbbd8] focus:border-[#BE94FD]"
      />
    </div>
  );
}
