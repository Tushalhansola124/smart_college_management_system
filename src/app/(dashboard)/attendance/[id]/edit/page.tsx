"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Pencil, Loader2 } from "lucide-react";

import {
  GetAttendanceById,
  UpdateAttendance,
  type IAttendance,
  type IAttendanceMessageResponse,
} from "@/components/Attendance/attendance.controller";
import {
  updateAttendanceSchema,
  type UpdateAttendanceFormValues,
} from "@/app/schemas/attendance.schema";
import { CustomDropdown, type DropdownOption } from "@/components/Attendance/CustomDropdown";
import { AttendanceFormSkeleton } from "@/components/Attendance/AttendanceSkeleton";

const statusOptions: DropdownOption[] = [
  { value: "PRESENT", label: "Present" },
  { value: "ABSENT", label: "Absent" },
  { value: "LATE", label: "Late" },
  { value: "HALF_DAY", label: "Half Day" },
];

export default function EditAttendancePage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [record, setRecord] = useState<IAttendance | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UpdateAttendanceFormValues>({
    resolver: zodResolver(updateAttendanceSchema),
    defaultValues: {
      attendanceStatus: "PRESENT",
      remarks: "",
    },
  });

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await GetAttendanceById(id);
        if (ignore) return;
        setRecord(res.data);
        reset({
          attendanceStatus: res.data.attendanceStatus,
          remarks: res.data.remarks ?? "",
        });
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Failed to load attendance record.");
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, [id, reset]);

  const onSubmit = async (values: UpdateAttendanceFormValues) => {
    try {
      const res: IAttendanceMessageResponse = await UpdateAttendance(id, {
        attendanceStatus: values.attendanceStatus,
        remarks: values.remarks,
      });

      if (res.success) {
        toast.success(res.message);
        router.push(`/attendance/${id}`);
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 sm:px-6 lg:px-10">
     

      <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
            <Pencil className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Edit Attendance</h1>
            <p className="text-sm text-slate-500">
              {record?.studentName ?? "Update attendance record."}
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          className="h-10 gap-2 rounded-full border-slate-200 px-5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          onClick={() => router.push("/attendance")}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
      </div>

      {isLoading ? (
        <AttendanceFormSkeleton />
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : record ? (
        <Card className="rounded-2xl border border-slate-200/80 shadow-sm">
          <CardContent className="space-y-7 p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-7" noValidate>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Student</p>
                  <p className="text-sm font-medium text-slate-900">{record.studentName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Subject</p>
                  <p className="text-sm font-medium text-slate-900">{record.subject?.name ?? "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Section</p>
                  <p className="text-sm font-medium text-slate-900">{record.classSection?.name ?? "-"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Date</p>
                  <p className="text-sm font-medium text-slate-900">{record.attendanceDate}</p>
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
                  onClick={() => router.push(`/attendance/${id}`)}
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
                  Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}