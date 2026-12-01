import type { RegisterData } from "../form/RegisterForm";
import {
  PhoneNumberInput,
  DateOfBirthInput,
  ProfileImageInput,
} from "../input";

type Props = {
  formData: RegisterData;
  updateFormData: (field: keyof RegisterData, value: string) => void;
};

export default function StepProfile({ formData, updateFormData }: Props) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-[#FAF5FF]">
        STEP 3 OF 3
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#F4EDFF] sm:text-[30px]">
        Make yourself at home.
      </h2>

      <p className="mt-2 text-xs text-[#FAF5FF] sm:text-sm">
        The finishing touches. A little personality goes a long way.
      </p>

      <div className="mt-5 flex flex-col gap-4">
        <PhoneNumberInput
          value={formData.phoneNumber}
          onChange={(value) => updateFormData("phoneNumber", value)}
        />

        <DateOfBirthInput
          value={formData.dateOfBirth}
          onChange={(value) => updateFormData("dateOfBirth", value)}
        />

        <ProfileImageInput
          value={formData.profileImage}
          onChange={(value) => updateFormData("profileImage", value)}
        />
      </div>
    </div>
  );
}
