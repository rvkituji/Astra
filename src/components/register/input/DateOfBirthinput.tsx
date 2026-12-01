"use client";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";

type DateOfBirthInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function DateOfBirthInput({ value, onChange }: DateOfBirthInputProps) {
  const selectedDate = value ? new Date(`${value}T00:00:00`) : undefined;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div>
      <label className="mb-2 block text-[13px] font-bold text-[#FAF5FF]">
        Date of birth
      </label>

      <Popover>
        <PopoverTrigger
          type="button"
          className="flex h-11 w-full items-center rounded-lg border border-[#CAD5E2] bg-[#34253F] px-3 text-left text-xs text-white outline-none transition hover:bg-[#443050] focus-visible:border-[#BE94FD]"
        >
          <CalendarIcon className="mr-2 h-4 w-4 text-[#DDB5FF]" />

          <span className={value ? "text-white" : "text-[#cdb9e5]/60"}>
            {selectedDate && !Number.isNaN(selectedDate.getTime())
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
            onSelect={(date) => {
              if (!date) return;

              const formattedDate = [
                date.getFullYear(),
                String(date.getMonth() + 1).padStart(2, "0"),
                String(date.getDate()).padStart(2, "0"),
              ].join("-");

              onChange(formattedDate);
            }}
            disabled={(date) => date >= today}
            captionLayout="dropdown"
            startMonth={new Date(1920, 0)}
            endMonth={today}
            className="bg-[#34253F] text-[#FAF5FF]"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
