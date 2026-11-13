"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { CustomDropdown, type DropdownOption } from "@/components/Attendance/CustomDropdown";

interface AttendanceFiltersProps {
  classSectionId: string;
  onClassSectionChange: (value: string) => void;
  classSectionOptions: DropdownOption[];
  date: string;
  onDateChange: (value: string) => void;
  fromDate: string;
  onFromDateChange: (value: string) => void;
  toDate: string;
  onToDateChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  onClearFilters: () => void;
}

const statusOptions: DropdownOption[] = [
  { value: "PRESENT", label: "Present" },
  { value: "ABSENT", label: "Absent" },
  { value: "LATE", label: "Late" },
  { value: "HALF_DAY", label: "Half Day" },
];

export function AttendanceFilters({
  classSectionId,
  onClassSectionChange,
  classSectionOptions,
  date,
  onDateChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  status,
  onStatusChange,
  onClearFilters,
}: AttendanceFiltersProps) {
  const hasActiveFilters = !!classSectionId || !!date || !!fromDate || !!toDate || !!status;

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        <CustomDropdown
          options={classSectionOptions}
          value={classSectionId}
          onChange={onClassSectionChange}
          placeholder="Class / Section"
        />
        <div className="space-y-1">
          <Input
            type="date"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className="h-11 rounded-full border-slate-200 bg-white text-sm shadow-sm focus-visible:border-[#0D9488] focus-visible:ring-2 focus-visible:ring-[#0D9488]/20"
          />
        </div>
        <Input
          type="date"
          value={fromDate}
          onChange={(e) => onFromDateChange(e.target.value)}
          placeholder="From date"
          className="h-11 rounded-full border-slate-200 bg-white text-sm shadow-sm focus-visible:border-[#0D9488] focus-visible:ring-2 focus-visible:ring-[#0D9488]/20"
        />
        <Input
          type="date"
          value={toDate}
          onChange={(e) => onToDateChange(e.target.value)}
          placeholder="To date"
          className="h-11 rounded-full border-slate-200 bg-white text-sm shadow-sm focus-visible:border-[#0D9488] focus-visible:ring-2 focus-visible:ring-[#0D9488]/20"
        />
        <CustomDropdown
          options={statusOptions}
          value={status}
          onChange={onStatusChange}
          placeholder="Status"
          searchable={false}
        />
      </div>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="h-8 gap-1.5 rounded-full px-3 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700"
          onClick={onClearFilters}
        >
          <X className="h-3.5 w-3.5" />
          Clear Filters
        </Button>
      )}
    </div>
  );
}