"use client";

import {
  useState,
  useEffect,
  useRef,
  type FormEvent,
  type ChangeEvent,
} from "react";
import { z } from "zod";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Check } from "lucide-react";
import { STEPS, copy } from "@/constants/register";

const personalInfoSchema = z.object({
  firstName: z.string().trim().min(2, "Enter at least 2 letters."),
  lastName: z.string().trim().min(2, "Enter at least 2 letters."),
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
});

const securitySchema = z
  .object({
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

const profileSchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(/^\+?[\d\s()-]+$/, "Please enter a valid phone number."),

  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required.")
    .refine((value) => {
      const birthDate = new Date(`${value}T00:00:00`);

      if (Number.isNaN(birthDate.getTime())) return false;

      const today = new Date();
      const cutoff = new Date(
        today.getFullYear() - 13,
        today.getMonth(),
        today.getDate(),
      );

      return birthDate <= cutoff;
    }, "You must be at least 13 years old to register."),
});

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  phoneNumber: "",
  dateOfBirth: "",
  profileImage: "",
};

export type RegisterData = typeof initialValues;

type FormValues = RegisterData;
type FieldErrors = Partial<Record<keyof FormValues, string>>;

const stepSchemas = [
  personalInfoSchema,
  securitySchema,
  profileSchema,
] as const;

const inputClass =
  "h-11 w-full rounded-lg border border-[#CAD5E2] bg-[#34253F] px-3 text-[13px] text-[#FAF5FF] caret-[#DDB5FF] outline-none placeholder:text-[#cdb9e5]/60 focus:border-[#BE94FD] focus:bg-[#34253F]";

const labelClass = "mb-2 block text-[13px] font-bold text-[#FAF5FF]";

function LockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#DDB5FF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute left-3 top-1/2 -translate-y-1/2"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#DDB5FF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#DDB5FF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 3 18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A11 11 0 0 1 12 5c6.4 0 10 7 10 7a13.7 13.7 0 0 1-3.1 3.8" />
      <path d="M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7a10.7 10.7 0 0 0 4-.8" />
    </svg>
  );
}

export default function RegisterForm() {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [photo, setPhoto] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedPhotoRef = useRef<File | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const steps = STEPS;

  const validateStep = (stepNumber: number) => {
    const result = stepSchemas[stepNumber - 1].safeParse(values);

    if (!result.success) {
      const newErrors: FieldErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FormValues;

        if (!newErrors[field]) {
          newErrors[field] = issue.message;
        }
      });

      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const field = name as keyof FormValues;

    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => {
      const updated = { ...current };

      delete updated[field];

      if (field === "password" || field === "confirmPassword") {
        delete updated.confirmPassword;
      }

      return updated;
    });
  };

  const goToStep = (targetStep: number) => {
    if (targetStep <= step) {
      setErrors({});
      setStep(targetStep);
      return;
    }

    for (let currentStep = 1; currentStep < targetStep; currentStep++) {
      const result = stepSchemas[currentStep - 1].safeParse(values);

      if (!result.success) {
        const newErrors: FieldErrors = {};

        result.error.issues.forEach((issue) => {
          const field = issue.path[0] as keyof FormValues;

          if (!newErrors[field]) {
            newErrors[field] = issue.message;
          }
        });

        setErrors(newErrors);
        setStep(currentStep);
        return;
      }
    }

    setErrors({});
    setStep(targetStep);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateStep(step)) return;

    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }

    const selectedPhoto = selectedPhotoRef.current;

    if (!selectedPhoto) {
      setErrors((current) => ({
        ...current,
        profileImage: "Please choose a profile photo.",
      }));
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedPhoto);

      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(uploadResult.error || "Photo upload failed.");
      }

      const registrationResponse = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          password: values.password,
          phoneNumber: values.phoneNumber,
          dateOfBirth: values.dateOfBirth,
          profileImage: uploadResult.pathname,
        }),
      });

      const registrationResult = await registrationResponse.json();

      if (!registrationResponse.ok) {
        throw new Error(
          registrationResult.error || "Registration could not be saved.",
        );
      }

      setValues((current) => ({
        ...current,
        profileImage: uploadResult.pathname,
      }));

      setIsSuccess(true);
    } catch (error) {
      setErrors((current) => ({
        ...current,
        profileImage:
          error instanceof Error ? error.message : "Something went wrong.",
      }));
    } finally {
      setIsUploading(false);
    }
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      selectedPhotoRef.current = null;
      setPhoto(null);

      setErrors((current) => ({
        ...current,
        profileImage: "Only JPG, PNG, and WebP images are allowed.",
      }));

      event.target.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      selectedPhotoRef.current = null;
      setPhoto(null);

      setErrors((current) => ({
        ...current,
        profileImage: "Image must be smaller than 4 MB.",
      }));

      event.target.value = "";
      return;
    }

    selectedPhotoRef.current = file;

    setErrors((current) => ({
      ...current,
      profileImage: undefined,
    }));

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;

    const formattedDate = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    setValues((current) => ({
      ...current,
      dateOfBirth: formattedDate,
    }));

    setErrors((current) => ({
      ...current,
      dateOfBirth: undefined,
    }));
  };

  const handleStartOver = () => {
    setValues({ ...initialValues });
    setStep(1);
    setErrors({});
    setPhoto(null);
    selectedPhotoRef.current = null;
    setIsSuccess(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const selectedDate = values.dateOfBirth
    ? new Date(`${values.dateOfBirth}T00:00:00`)
    : undefined;

  const [maxBirthDate, setMaxBirthDate] = useState<Date | null>(null);

  useEffect(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setFullYear(date.getFullYear() - 13);
    setMaxBirthDate(date);
  }, []);

  // SUCCESS SCREEN
  if (isSuccess) {
    return (
      <div className="flex min-h-[500px] w-full flex-col items-center justify-center px-6 py-12 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#DDB5FF]/40 bg-[#34253F]">
          <Check size={42} strokeWidth={2} className="text-[#DDB5FF]" />
        </div>

        <h2 className="text-3xl font-bold text-[#F4EDFF] sm:text-[36px]">
          You're all set!
        </h2>

        <p className="mt-3 max-w-sm text-[13px] leading-6 text-[#CDB9E5]">
          Your profile has been created successfully. Welcome to Astra!
        </p>

        <button
          type="button"
          onClick={handleStartOver}
          className="mt-8 h-11 rounded-lg border border-[#BE94FD] bg-gradient-to-r from-[#8f47ca] via-[#c4a2e1] to-[#6e44d2] px-10 text-[14px] font-bold text-[#261432] transition hover:brightness-110"
        >
          Start Over
        </button>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 box-border p-4 sm:p-6">
      <div className="mb-7">
        <div className="relative flex items-center justify-between">
          <div className="absolute left-[16px] right-[16px] top-4 h-[2px] bg-[#34253F]">
            <div
              className="h-full bg-[#BE94FD] transition-all duration-300"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            />
          </div>

          {steps.map((item, index) => {
            const number = index + 1;
            const active = step === number;
            const completed = step > number;
            const StepIcon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => goToStep(number)}
                className="relative z-10 flex flex-col items-center gap-2"
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-[12px] font-bold ${
                    active || completed
                      ? "border-[#a56acf] bg-[#BE94FD] text-[#261432]"
                      : "border-[#E2E8F0] bg-[#34253F] text-[#FAF5FF]"
                  }`}
                >
                  {completed ? <StepIcon className="h-4 w-4" /> : number}
                </span>

                <span
                  className={`text-[10px] sm:text-[12px] ${
                    active ? "text-[#FAF5FF]" : "text-[#cdb9e5]"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-6">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#FAF5FF]">
            STEP {step} OF 3
          </p>

          <h2 className="text-2xl font-bold text-[#F4EDFF] sm:text-[30px]">
            {copy[(step - 1) as keyof typeof copy].title}
          </h2>

          <p className="mt-2 text-[12px] text-[#FAF5FF]">
            {copy[(step - 1) as keyof typeof copy].description}
          </p>
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={labelClass}>
                  First name
                </label>

                <input
                  id="firstName"
                  name="firstName"
                  value={values.firstName}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g. Alex"
                  className={inputClass}
                />

                {errors.firstName && (
                  <p className="mt-1 text-[11px] text-red-300">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className={labelClass}>
                  Last name
                </label>

                <input
                  id="lastName"
                  name="lastName"
                  value={values.lastName}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g. Morgan"
                  className={inputClass}
                />

                {errors.lastName && (
                  <p className="mt-1 text-[11px] text-red-300">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email address
              </label>

              <input
                id="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                type="email"
                placeholder="you@example.com"
                className={inputClass}
              />

              {errors.email && (
                <p className="mt-1 text-[11px] text-red-300">{errors.email}</p>
              )}
            </div>

            <p className="text-[11px] text-[#FAF5FF]">
              A little connection starts with the right address.
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <label htmlFor="password" className={labelClass}>
                Password
              </label>

              <div className="relative">
                <LockIcon />

                <input
                  id="password"
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className={`${inputClass} pl-10 pr-10`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-[11px] text-red-300">
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className={labelClass}>
                Confirm password
              </label>

              <div className="relative">
                <LockIcon />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  className={`${inputClass} pl-10 pr-10`}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  <EyeIcon visible={showConfirmPassword} />
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="mt-1 text-[11px] text-red-300">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone number
              </label>

              <div className="relative">
                <svg
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#DDB5FF]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.34 1.83.58 2.79.7A2 2 0 0 1 22 16.92z" />
                </svg>

                <input
                  id="phone"
                  name="phoneNumber"
                  value={values.phoneNumber}
                  onChange={handleChange}
                  type="tel"
                  placeholder="99112233"
                  className={`${inputClass} pl-10`}
                />
              </div>

              {errors.phoneNumber && (
                <p className="mt-1 text-[11px] text-red-300">
                  {errors.phoneNumber}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Date of birth</label>

              <Popover>
                <PopoverTrigger
                  type="button"
                  className={`${inputClass} flex items-center justify-start text-left`}
                >
                  <CalendarIcon className="mr-2 h-4 w-4 shrink-0 text-[#DDB5FF]" />

                  <span>
                    {selectedDate
                      ? selectedDate.toLocaleDateString()
                      : "Choose your birthday"}
                  </span>
                </PopoverTrigger>

                <PopoverContent
                  align="start"
                  className="w-auto border border-[#6D527F] bg-[#34253F] p-0 text-[#FAF5FF]"
                >
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    disabled={(date) =>
                      maxBirthDate !== null && date > maxBirthDate
                    }
                    captionLayout="dropdown"
                    startMonth={new Date(1900, 0)}
                    endMonth={maxBirthDate ?? undefined}
                    defaultMonth={maxBirthDate ?? new Date(2013, 11, 1)}
                    className="bg-[#34253F] text-[#FAF5FF]"
                  />
                </PopoverContent>
              </Popover>

              {errors.dateOfBirth && (
                <p className="mt-1 text-[11px] text-red-300">
                  {errors.dateOfBirth}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Profile photo</label>

              <label className="flex cursor-pointer items-center gap-4 rounded-lg border border-dashed border-[#BE94FD] bg-[#34253F] p-4 transition hover:bg-[#443050]">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#BE94FD] bg-[#21152E]">
                  {photo ? (
                    <img
                      src={photo}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="12"
                        cy="8"
                        r="4"
                        stroke="#DDB5FF"
                        strokeWidth="1.8"
                      />

                      <path
                        d="M4 21C4 16.8 7.6 14 12 14C16.4 14 20 16.8 20 21"
                        stroke="#DDB5FF"
                        strokeWidth="1.8"
                      />
                    </svg>
                  )}
                </div>

                <div>
                  <p className="text-[12px] font-bold text-[#FAF5FF]">
                    {photo ? "Change photo" : "Choose a profile photo"}
                  </p>

                  <p className="mt-1 text-[10px] text-[#cdb9e5]">
                    JPG, PNG or WebP - Up to 4 MB
                  </p>
                </div>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>

              {errors.profileImage && (
                <p className="mt-1 text-[11px] text-red-300">
                  {errors.profileImage}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mt-7 flex gap-3">
          {step > 1 && (
            <button
              type="button"
              onClick={() => goToStep(step - 1)}
              disabled={isUploading}
              className="h-11 flex-1 rounded-lg border border-[#BE94FD] bg-[#34253F] text-[13px] font-bold text-[#FAF5FF] transition hover:bg-[#443050] disabled:cursor-not-allowed disabled:opacity-60"
            >
              ← Back
            </button>
          )}

          <button
            type="submit"
            disabled={isUploading}
            className="h-11 flex-1 rounded-lg border border-[#BE94FD] bg-gradient-to-r from-[#8f47ca] via-[#c4a2e1] to-[#6e44d2] text-[14px] font-bold text-[#261432] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUploading
              ? "Uploading photo..."
              : step === 3
                ? "Create my profile →"
                : "Continue →"}
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-center">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <rect
              x="4"
              y="10"
              width="16"
              height="11"
              rx="2"
              stroke="#DDB5FF"
              strokeWidth="1.8"
            />

            <path
              d="M8 10V7a4 4 0 0 1 8 0v3"
              stroke="#DDB5FF"
              strokeWidth="1.8"
            />
          </svg>

          <span className="text-[10px] text-[#FAF5FF]">
            Progress is saved when you click Continue.
          </span>
        </div>
      </form>
    </div>
  );
}
