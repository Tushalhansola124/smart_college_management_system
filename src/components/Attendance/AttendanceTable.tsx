"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Eye, MoreHorizontal, Pencil, ClipboardList } from "lucide-react";
import { useRouter } from "next/navigation";
import type { IAttendance, AttendanceStatus } from "@/components/Attendance/attendance.controller";

interface AttendanceTableProps {
  records: IAttendance[];
  startIndex?: number;
  onEditClick: (record: IAttendance) => void;
}

function formatDate(dateString: string) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

const statusConfig: Record<AttendanceStatus, { label: string; className: string; dot: string }> = {
  PRESENT: { label: "Present", className: "border-emerald-200 bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
  ABSENT: { label: "Absent", className: "border-rose-200 bg-rose-50 text-rose-700", dot: "bg-rose-500" },
  LATE: { label: "Late", className: "border-amber-200 bg-amber-50 text-amber-700", dot: "bg-amber-500" },
  HALF_DAY: { label: "Half Day", className: "border-teal-200 bg-teal-50 text-[#0D9488]", dot: "bg-[#0D9488]" },
};

export function AttendanceTable({ records, startIndex = 0, onEditClick }: AttendanceTableProps) {
  const router = useRouter();

  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
          <ClipboardList className="h-5 w-5" strokeWidth={2.25} />
        </div>
        <p className="text-sm font-semibold text-slate-900">No attendance records found</p>
        <p className="text-sm text-slate-500">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-slate-200 bg-slate-50/80 hover:bg-slate-50/80">
            <TableHead className="h-11 w-14 text-xs font-semibold uppercase tracking-wider text-slate-500">#</TableHead>
            <TableHead className="h-11 text-xs font-semibold uppercase tracking-wider text-slate-500">Student</TableHead>
            <TableHead className="h-11 text-xs font-semibold uppercase tracking-wider text-slate-500">Subject</TableHead>
            <TableHead className="h-11 text-xs font-semibold uppercase tracking-wider text-slate-500">Section</TableHead>
            <TableHead className="h-11 text-xs font-semibold uppercase tracking-wider text-slate-500">Faculty</TableHead>
            <TableHead className="h-11 text-xs font-semibold uppercase tracking-wider text-slate-500">Date</TableHead>
            <TableHead className="h-11 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</TableHead>
            <TableHead className="h-11 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {records.map((rec, index) => {
            const config = statusConfig[rec.attendanceStatus];
            return (
              <TableRow
                key={rec.id}
                className="border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50/60"
              >
                <TableCell className="py-3.5 text-slate-400">{startIndex + index + 1}</TableCell>
                <TableCell className="py-3.5 font-medium text-slate-900">{rec.studentName}</TableCell>
                <TableCell className="py-3.5 text-slate-600">{rec.subject?.name ?? "-"}</TableCell>
                <TableCell className="py-3.5 text-slate-600">{rec.classSection?.name ?? "-"}</TableCell>
                <TableCell className="py-3.5 text-slate-600">{rec.facultyName}</TableCell>
                <TableCell className="py-3.5 text-slate-500">{formatDate(rec.attendanceDate)}</TableCell>
                <TableCell className="py-3.5">
                  <Badge variant="outline" className={`gap-1.5 rounded-full font-medium ${config.className}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
                    {config.label}
                  </Badge>
                </TableCell>
                <TableCell className="py-3.5 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                        aria-label={`Actions for ${rec.studentName}`}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-36">
                      <DropdownMenuItem className="gap-2" onClick={() => router.push(`/attendance/${rec.id}`)}>
                        <Eye className="h-4 w-4" />
                        View
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2" onClick={() => onEditClick(rec)}>
                        <Pencil className="h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}