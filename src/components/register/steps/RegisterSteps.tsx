import type { RegisterData } from "../form/RegisterForm";
import StepPersonal from "./StepPersonal";
import StepSecurity from "./StepSecurity";
import StepProfile from "./StepProfile";
import RegisterActions from "../form/RegisterActions";

type RegisterStepsProps = {
  currentStep: number;
  formData: RegisterData;
  updateFormData: (field: keyof RegisterData, value: string) => void;
  onNext: () => void;
  onBack: () => void;
  onFinish: () => void;
};

export default function RegisterSteps({
  currentStep,
  formData,
  updateFormData,
  onNext,
  onBack,
  onFinish,
}: RegisterStepsProps) {
  return (
    <div className="mt-6">
      {currentStep === 1 && (
        <StepPersonal formData={formData} updateFormData={updateFormData} />
      )}

      {currentStep === 2 && (
        <StepSecurity formData={formData} updateFormData={updateFormData} />
      )}

      {currentStep === 3 && (
        <StepProfile formData={formData} updateFormData={updateFormData} />
      )}

      <RegisterActions
        currentStep={currentStep}
        onNext={onNext}
        onBack={onBack}
        onFinish={onFinish}
      />
    </div>
  );
}
