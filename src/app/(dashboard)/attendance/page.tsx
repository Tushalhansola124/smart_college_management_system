"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ClipboardList, ClipboardPlus, ChevronLeft, ChevronRight } from "lucide-react";

import {
  GetAttendances,
  GetAttendanceBySection,
  GetAttendanceByDate,
  GetAttendanceByDateRange,
  type IAttendance,
} from "@/components/Attendance/attendance.controller";
import { GetClassSections, type IClassSection } from "@/components/class-section/class-section.controller";

import { AttendanceStats } from "@/components/Attendance/AttendanceStats";
import { AttendanceFilters } from "@/components/Attendance/AttendanceFilters";
import { AttendanceTable } from "@/components/Attendance/AttendanceTable";

import {
  AttendanceStatsSkeleton,
  AttendanceTableSkeleton,
} from "@/components/Attendance/AttendanceSkeleton";
import type { DropdownOption } from "@/components/Attendance/CustomDropdown";

const PAGE_SIZE = 10;

export default function AttendancePage() {
  const router = useRouter();

  const [records, setRecords] = useState<IAttendance[]>([]);
  const [classSectionId, setClassSectionId] = useState("");
  const [date, setDate] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [status, setStatus] = useState("");

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [classSections, setClassSections] = useState<IClassSection[]>([]);

  const fetchRecords = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      let res;
      if (fromDate && toDate) {
        res = await GetAttendanceByDateRange(fromDate, toDate, page, PAGE_SIZE);
      } else if (date) {
        res = await GetAttendanceByDate(date, page, PAGE_SIZE);
      } else if (classSectionId) {
        res = await GetAttendanceBySection(classSectionId, page, PAGE_SIZE);
      } else {
        res = await GetAttendances(page, PAGE_SIZE);
      }
      setRecords(res.data.content);
      setTotalPages(res.data.totalPages);
      setTotalElements(res.data.totalElements);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load attendance records.");
    } finally {
      setIsLoading(false);
    }
  }, [page, classSectionId, date, fromDate, toDate]);

  const fetchClassSections = useCallback(async () => {
    try {
      const res = await GetClassSections(0, 100);
      setClassSections(res.data.content);
    } catch {
      // Filter stays empty if this fails.
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    (async () => {
      if (ignore) return;
      await fetchRecords();
    })();
    return () => {
      ignore = true;
    };
  }, [fetchRecords]);

  useEffect(() => {
    let ignore = false;
    (async () => {
      if (ignore) return;
      await fetchClassSections();
    })();
    return () => {
      ignore = true;
    };
  }, [fetchClassSections]);

  const classSectionOptions: DropdownOption[] = useMemo(
    () => classSections.map((cs) => ({ value: cs.id, label: cs.name })),
    [classSections]
  );

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      const matchesClassSection =
        classSectionId && !fromDate && !date ? r.classSection?.id === classSectionId : true;
      const matchesStatus = status ? r.attendanceStatus === status : true;
      return matchesClassSection && matchesStatus;
    });
  }, [records, classSectionId, status, fromDate, date]);

  const presentCount = records.filter((r) => r.attendanceStatus === "PRESENT").length;
  const absentCount = records.filter((r) => r.attendanceStatus === "ABSENT").length;
  const lateCount = records.filter((r) => r.attendanceStatus === "LATE").length;
  const halfDayCount = records.filter((r) => r.attendanceStatus === "HALF_DAY").length;

  const handleClearFilters = () => {
    setClassSectionId("");
    setDate("");
    setFromDate("");
    setToDate("");
    setStatus("");
    setPage(0);
  };

  const handleEditClick = (record: IAttendance) => {
    router.push(`/attendance/${record.id}/edit`);
  };

  return (
    <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
     

      <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
            <ClipboardList className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Attendance</h1>
            <p className="text-sm text-slate-500">
              Track and manage student attendance across sections and subjects.
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          className="h-10 gap-2 rounded-full border-[#0D9488] bg-white px-5 text-sm font-medium text-[#0D9488] shadow-sm transition-colors hover:bg-[#0D9488] hover:text-white"
          onClick={() => router.push("/attendance/create")}
        >
          <ClipboardPlus className="h-4 w-4" />
          Mark Attendance
        </Button>
      </div>

      {isLoading ? (
        <AttendanceStatsSkeleton />
      ) : (
        <AttendanceStats
          present={presentCount}
          absent={absentCount}
          late={lateCount}
          halfDay={halfDayCount}
        />
      )}

      <AttendanceFilters
        classSectionId={classSectionId}
        onClassSectionChange={(v) => {
          setClassSectionId(v);
          setPage(0);
        }}
        classSectionOptions={classSectionOptions}
        date={date}
        onDateChange={(v) => {
          setDate(v);
          setPage(0);
        }}
        fromDate={fromDate}
        onFromDateChange={(v) => {
          setFromDate(v);
          setPage(0);
        }}
        toDate={toDate}
        onToDateChange={(v) => {
          setToDate(v);
          setPage(0);
        }}
        status={status}
        onStatusChange={setStatus}
        onClearFilters={handleClearFilters}
      />

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-medium text-rose-700">{error}</p>
          <Button variant="outline" className="mt-3 rounded-full" onClick={fetchRecords}>
            Try Again
          </Button>
        </div>
      ) : isLoading ? (
        <AttendanceTableSkeleton />
      ) : (
        <AttendanceTable
          records={filteredRecords}
          startIndex={page * PAGE_SIZE}
          onEditClick={handleEditClick}
        />
      )}

      {!isLoading && !error && totalPages > 1 && (
        <div className="flex items-center justify-between pt-1">
          <p className="text-sm text-slate-500">
            Page <span className="font-medium text-slate-900">{page + 1}</span> of{" "}
            <span className="font-medium text-slate-900">{totalPages}</span>
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-1 rounded-lg border-slate-200"
              disabled={page === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1 rounded-lg border-slate-200"
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}