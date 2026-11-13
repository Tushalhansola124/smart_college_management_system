"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Pencil } from "lucide-react";

import { GetAttendanceById, type IAttendance } from "@/components/Attendance/attendance.controller";
import { AttendanceView } from "@/components/Attendance/AttendanceView";
import { AttendanceViewSkeleton } from "@/components/Attendance/AttendanceSkeleton";

export default function AttendanceDetailsPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [record, setRecord] = useState<IAttendance | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await GetAttendanceById(id);
        if (!ignore) setRecord(res.data);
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
  }, [id]);

  return (
    <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10">
     

      <div className="flex items-center justify-between border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Attendance Details</h1>
          <p className="text-sm text-slate-500">View complete attendance record.</p>
        </div>
        <div className="flex gap-2.5">
          <Button
            variant="outline"
            className="h-10 gap-2 rounded-full border-slate-200 px-5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
            onClick={() => router.push("/attendance")}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          {record && (
            <Button
              variant="outline"
              className="h-10 gap-2 rounded-full border-slate-200 px-5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
              onClick={() => router.push(`/attendance/${id}/edit`)}
            >
              <Pencil className="h-4 w-4" />
              Edit
            </Button>
          )}
        </div>
      </div>

      {isLoading ? (
        <AttendanceViewSkeleton />
      ) : error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : record ? (
        <AttendanceView record={record} />
      ) : null}
    </div>
  );
}