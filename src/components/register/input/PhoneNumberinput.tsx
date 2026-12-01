import { Phone } from "lucide-react";

type PhoneNumberInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function PhoneNumberInput({ value, onChange }: PhoneNumberInputProps) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-bold text-[#FAF5FF]">
        Phone number
      </label>

      <div className="relative">
        <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#DDB5FF]" />

        <input
          type="tel"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder=" 9911 2233"
          className="h-11 w-full rounded-lg border border-[#CAD5E2] bg-[#34253F] pl-10 pr-3 text-xs text-white outline-none placeholder:text-[#cbbbd8] focus:border-[#BE94FD]"
        />
      </div>
    </div>
  );
}
