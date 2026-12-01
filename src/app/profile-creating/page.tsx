"use client";

import { useEffect, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";

export default function ProfileCreatingPage() {
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsComplete(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#21152E] px-6">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#B477E5]/40 bg-[#34253F]">
          {isComplete ? (
            <Check size={40} className="text-[#DDB5FF]" />
          ) : (
            <LoaderCircle size={40} className="animate-spin text-[#DDB5FF]" />
          )}
        </div>

        <h1 className="text-3xl font-bold text-[#FAF5FF]">
          {isComplete ? "Your profile is ready!" : "Creating your profile"}
        </h1>

        <p className="mt-3 text-sm text-[#CDB9E5]">
          {isComplete
            ? "Welcome to Astra! Your profile photo has been uploaded successfully."
            : "We're getting everything ready for you. Just a moment while your Astra profile is being created."}
        </p>
      </div>
    </main>
  );
}
