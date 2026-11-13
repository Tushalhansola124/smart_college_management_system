import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  GraduationCap,
  UserCog,
  Building2,
  BookOpen,
  CalendarRange,
  LayoutGrid,
  CalendarClock,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ISuperAdminOverview } from "@/components/Dashboard/dashboard.controller.ts";

interface OverviewStatsProps {
  overview: ISuperAdminOverview;
}

interface StatConfig {
  label: string;
  value: number;
  icon: LucideIcon;
  iconClass: string;
}

export function OverviewStats({ overview }: OverviewStatsProps) {
  const stats: StatConfig[] = [
    { label: "Total Users", value: overview.totalUsers, icon: Users, iconClass: "bg-teal-50 text-[#0D9488] ring-teal-100" },
    { label: "Students", value: overview.totalStudents, icon: GraduationCap, iconClass: "bg-sky-50 text-sky-600 ring-sky-100" },
    { label: "Faculty", value: overview.totalFaculty, icon: UserCog, iconClass: "bg-violet-50 text-violet-600 ring-violet-100" },
    { label: "Departments", value: overview.totalDepartments, icon: Building2, iconClass: "bg-amber-50 text-amber-600 ring-amber-100" },
    { label: "Courses", value: overview.totalCourses, icon: BookOpen, iconClass: "bg-rose-50 text-rose-600 ring-rose-100" },
    { label: "Semesters", value: overview.totalSemesters, icon: CalendarClock, iconClass: "bg-emerald-50 text-emerald-600 ring-emerald-100" },
    { label: "Academic Years", value: overview.totalAcademicYears, icon: CalendarRange, iconClass: "bg-indigo-50 text-indigo-600 ring-indigo-100" },
    { label: "Class Sections", value: overview.totalClassSections, icon: LayoutGrid, iconClass: "bg-cyan-50 text-cyan-600 ring-cyan-100" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          className="group rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
        >
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold tabular-nums text-slate-900">{stat.value}</p>
            </div>
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset transition-transform duration-200 group-hover:scale-105 ${stat.iconClass}`}
            >
              <stat.icon className="h-4.5 w-4.5" strokeWidth={2.25} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}