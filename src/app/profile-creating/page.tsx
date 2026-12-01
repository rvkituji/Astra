import { LoaderCircle } from "lucide-react";

export default function ProfileCreatingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#21152E] px-6">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#B477E5]/40 bg-[#34253F]">
          <LoaderCircle size={40} className="animate-spin text-[#DDB5FF]" />
        </div>

        <h1 className="text-3xl font-bold text-[#FAF5FF]">
          Creating your profile
        </h1>

        <p className="mt-3 text-sm text-[#CDB9E5]">
          We're getting everything ready for you. Just a moment while your Astra
          profile is being created.
        </p>
      </div>
    </main>
  );
}
