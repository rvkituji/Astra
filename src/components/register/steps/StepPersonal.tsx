import type { RegisterData } from "../form/RegisterForm";
import { NameInput, EmailInput } from "../input";

type Props = {
  formData: RegisterData;
  updateFormData: (field: keyof RegisterData, value: string) => void;
};

export default function StepPersonal({ formData, updateFormData }: Props) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-[#FAF5FF]">
        STEP 1 OF 3
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#F4EDFF] sm:text-[30px]">
        Let’s start with you.
      </h2>

      <p className="mt-2 text-xs text-[#FAF5FF] sm:text-sm">
        A few details to make this space your own.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <NameInput
          label="First name"
          value={formData.firstName}
          placeholder="e.g. Alex"
          onChange={(value) => updateFormData("firstName", value)}
        />

        <NameInput
          label="Last name"
          value={formData.lastName}
          placeholder="e.g. Morgan"
          onChange={(value) => updateFormData("lastName", value)}
        />

        <div className="sm:col-span-2">
          <EmailInput
            value={formData.email}
            onChange={(value) => updateFormData("email", value)}
          />
        </div>
      </div>
    </div>
  );
}
