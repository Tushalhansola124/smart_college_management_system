import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { IAttendance, AttendanceStatus } from "@/components/Attendance/attendance.controller.ts";

interface AttendanceViewProps {
  record: IAttendance;
}

const statusConfig: Record<AttendanceStatus, { label: string; className: string }> = {
  PRESENT: { label: "Present", className: "border-emerald-200 bg-emerald-50 text-emerald-700" },
  ABSENT: { label: "Absent", className: "border-rose-200 bg-rose-50 text-rose-700" },
  LATE: { label: "Late", className: "border-amber-200 bg-amber-50 text-amber-700" },
  HALF_DAY: { label: "Half Day", className: "border-teal-200 bg-teal-50 text-[#0D9488]" },
};

function formatDateTime(dateString: string | null) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(dateString: string) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-slate-900">{value}</p>
    </div>
  );
}

export function AttendanceView({ record }: AttendanceViewProps) {
  const config = statusConfig[record.attendanceStatus];

  return (
    <Card className="rounded-2xl border border-slate-200/80 shadow-sm">
      <CardContent className="p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{record.studentName}</h2>
            <p className="text-sm text-muted-foreground">{formatDate(record.attendanceDate)}</p>
          </div>
          <Badge variant="outline" className={config.className}>
            {config.label}
          </Badge>
        </div>

        <Separator className="mb-6" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field label="Subject" value={record.subject?.name ?? "-"} />
          <Field label="Class / Section" value={record.classSection?.name ?? "-"} />
          <Field label="Faculty" value={record.facultyName} />
          <Field label="Semester" value={record.semester?.name ?? "-"} />
          <Field label="Academic Year" value={record.academicYear?.name ?? "-"} />
          <Field label="Attendance Date" value={formatDate(record.attendanceDate)} />
          <Field label="Created At" value={formatDateTime(record.createdAt)} />
          <Field label="Updated At" value={formatDateTime(record.updatedAt)} />
          <div className="space-y-1 sm:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Remarks</p>
            <p className="text-sm leading-relaxed text-slate-700">{record.remarks || "No remarks."}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}