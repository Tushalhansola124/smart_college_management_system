"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createAttendanceSchema,
  type CreateAttendanceFormValues,
} from "@/app/schemas/attendance.schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { CustomDropdown, type DropdownOption } from "@/components/Attendance/CustomDropdown";
import { Loader2 } from "lucide-react";

interface AttendanceFormProps {
  isSubmitting: boolean;
  assignmentOptions: DropdownOption[];
  assignmentsLoading?: boolean;
  studentOptions: DropdownOption[];
  studentsLoading?: boolean;
  onSubmit: (values: CreateAttendanceFormValues) => void;
  onCancel: () => void;
}

const statusOptions: DropdownOption[] = [
  { value: "PRESENT", label: "Present" },
  { value: "ABSENT", label: "Absent" },
  { value: "LATE", label: "Late" },
  { value: "HALF_DAY", label: "Half Day" },
];

export function AttendanceForm({
  isSubmitting,
  assignmentOptions,
  assignmentsLoading = false,
  studentOptions,
  studentsLoading = false,
  onSubmit,
  onCancel,
}: AttendanceFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<CreateAttendanceFormValues>({
    resolver: zodResolver(createAttendanceSchema),
    defaultValues: {
      assignmentId: "",
      studentId: "",
      attendanceDate: "",
      attendanceStatus: "PRESENT",
      remarks: "",
    },
  });

  return (
    <Card className="rounded-2xl border border-slate-200/80 shadow-sm">
      <CardContent className="space-y-7 p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-7" noValidate>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="space-y-2.5 sm:col-span-2">
              <Label className="text-sm font-medium text-slate-700">
                Teaching Assignment <span className="text-rose-500">*</span>
              </Label>
              <Controller
                control={control}
                name="assignmentId"
                render={({ field }) => (
                  <CustomDropdown
                    options={assignmentOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select faculty / subject / section"
                    loading={assignmentsLoading}
                    error={!!errors.assignmentId}
                  />
                )}
              />
              <p className="text-xs text-slate-400">
                Choose the faculty-subject-section mapping this attendance belongs to.
              </p>
              {errors.assignmentId && (
                <p className="text-sm text-rose-500">{errors.assignmentId.message}</p>
              )}
            </div>

            <div className="space-y-2.5 sm:col-span-2">
              <Label className="text-sm font-medium text-slate-700">
                Student <span className="text-rose-500">*</span>
              </Label>
              <Controller
                control={control}
                name="studentId"
                render={({ field }) => (
                  <CustomDropdown
                    options={studentOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Search and select a student"
                    loading={studentsLoading}
                    error={!!errors.studentId}
                  />
                )}
              />
              {errors.studentId && (
                <p className="text-sm text-rose-500">{errors.studentId.message}</p>
              )}
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="attendanceDate" className="text-sm font-medium text-slate-700">
                Attendance Date <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="attendanceDate"
                type="date"
                className="h-12 w-full rounded-lg text-base"
                {...register("attendanceDate")}
              />
              {errors.attendanceDate && (
                <p className="text-sm text-rose-500">{errors.attendanceDate.message}</p>
              )}
            </div>

            <div className="space-y-2.5">
              <Label className="text-sm font-medium text-slate-700">
                Status <span className="text-rose-500">*</span>
              </Label>
              <Controller
                control={control}
                name="attendanceStatus"
                render={({ field }) => (
                  <CustomDropdown
                    options={statusOptions}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="Select status"
                    searchable={false}
                    error={!!errors.attendanceStatus}
                  />
                )}
              />
              {errors.attendanceStatus && (
                <p className="text-sm text-rose-500">{errors.attendanceStatus.message}</p>
              )}
            </div>

            <div className="space-y-2.5 sm:col-span-2">
              <Label htmlFor="remarks" className="text-sm font-medium text-slate-700">
                Remarks
              </Label>
              <Textarea
                id="remarks"
                rows={3}
                placeholder="Optional remarks"
                className="rounded-lg text-base"
                {...register("remarks")}
              />
              {errors.remarks && (
                <p className="text-sm text-rose-500">{errors.remarks.message}</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-6">
            <Button
              type="button"
              variant="outline"
              className="h-11 rounded-full border-slate-200 px-6 text-sm font-medium"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 gap-2 rounded-full bg-[#0D9488] px-6 text-sm font-medium shadow-sm hover:bg-[#0F766E]"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Mark Attendance
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}