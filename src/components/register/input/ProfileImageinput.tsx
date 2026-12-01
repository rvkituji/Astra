export {};

type ProfileImageInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ProfileImageInput({ value, onChange }: ProfileImageInputProps) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-bold text-[#FAF5FF]">
        Profile picture
      </label>

      <div className="flex items-center gap-4">
        {value ? (
          <img
            src={value}
            alt="Profile preview"
            className="h-14 w-14 rounded-full border border-[#BE94FD] object-cover"
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-[#BE94FD] text-xl text-[#DDB5FF]">
            +
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result === "string") {
                onChange(reader.result);
              }
            };
            reader.readAsDataURL(file);
          }}
          className="min-w-0 w-full text-xs text-[#FAF5FF] file:mr-3 file:rounded-lg file:border-0 file:bg-[#BE94FD] file:px-3 file:py-2 file:text-xs file:font-bold file:text-[#261432]"
        />
      </div>
    </div>
  );
}
