"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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
import { ArrowLeft, ClipboardPlus } from "lucide-react";

import { AttendanceForm } from "@/components/Attendance/AttendanceForm";
import {
  CreateAttendance,
  type IAttendanceMessageResponse,
} from "@/components/Attendance/attendance.controller";
import { GetAssignments, type IAssignment } from "@/components/assignment/contoller";
import { GetStudents, type IStudent } from "@/components/student/contoller";
import type { CreateAttendanceFormValues } from "@/app/schemas/attendance.schema";
import type { DropdownOption } from "@/components/Attendance/CustomDropdown";

export default function CreateAttendancePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [assignments, setAssignments] = useState<IAssignment[]>([]);
  const [assignmentsLoading, setAssignmentsLoading] = useState(true);

  const [students, setStudents] = useState<IStudent[]>([]);
  const [studentsLoading, setStudentsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    (async () => {
      try {
        const res = await GetAssignments(0, 100);
        if (!ignore) setAssignments(res.data.content);
      } catch {
        // Dropdown stays empty.
      } finally {
        if (!ignore) setAssignmentsLoading(false);
      }
    })();

    (async () => {
      try {
        const res = await GetStudents(0, 100);
        if (!ignore) setStudents(res.data.content);
      } catch {
        // Dropdown stays empty.
      } finally {
        if (!ignore) setStudentsLoading(false);
      }
    })();

    return () => {
      ignore = true;
    };
  }, []);

  const assignmentOptions: DropdownOption[] = assignments.map((a) => ({
    value: a.id,
    label: `${a.facultyName} - ${a.subject?.name ?? "-"}`,
    sublabel: `${a.classSection?.name ?? "-"} / ${a.semester?.name ?? "-"}`,
  }));

  const studentOptions: DropdownOption[] = students.map((s) => ({
    value: s.id,
    label: s.fullName,
    sublabel: s.studentCode,
  }));

  const handleSubmit = async (values: CreateAttendanceFormValues) => {
    setIsSubmitting(true);
    try {
      const res: IAttendanceMessageResponse = await CreateAttendance({
        studentId: values.studentId,
        assignmentId: values.assignmentId,
        attendanceDate: values.attendanceDate,
        attendanceStatus: values.attendanceStatus,
        remarks: values.remarks,
      });

      if (res.success) {
        toast.success(res.message);
        router.push("/attendance");
        router.refresh();
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:px-10">
      
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
            <ClipboardPlus className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Mark Attendance</h1>
            <p className="text-sm text-slate-500">Record a student&apos;s attendance for a class.</p>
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

      <AttendanceForm
        isSubmitting={isSubmitting}
        assignmentOptions={assignmentOptions}
        assignmentsLoading={assignmentsLoading}
        studentOptions={studentOptions}
        studentsLoading={studentsLoading}
        onSubmit={handleSubmit}
        onCancel={() => router.push("/attendance")}
      />
    </div>
  );
}