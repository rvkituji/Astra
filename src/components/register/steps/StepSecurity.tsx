import type { RegisterData } from "../form/RegisterForm";
import { PasswordInput } from "../input";

type Props = {
  formData: RegisterData;
  updateFormData: (field: keyof RegisterData, value: string) => void;
};

export default function StepSecurity({ formData, updateFormData }: Props) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-[#FAF5FF]">
        STEP 2 OF 3
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#F4EDFF] sm:text-[30px]">
        Secure your account.
      </h2>

      <p className="mt-2 text-xs text-[#FAF5FF] sm:text-sm">
        Create a strong password to protect your Astra account.
      </p>

      <div className="mt-6 space-y-5">
        <PasswordInput
          label="Password"
          value={formData.password}
          placeholder="Enter your password"
          onChange={(value) => updateFormData("password", value)}
        />

        <PasswordInput
          label="Confirm password"
          value={formData.confirmPassword}
          placeholder="Confirm your password"
          onChange={(value) => updateFormData("confirmPassword", value)}
        />
      </div>

      <p className="mt-3 text-[11px] text-[#FAF5FF]">
        Use at least 8 characters.
      </p>
    </div>
  );
}
