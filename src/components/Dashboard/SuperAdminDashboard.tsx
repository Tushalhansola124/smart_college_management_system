/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  RefreshCw,
  Users,
  GraduationCap,
  UserCog,
  Building2,
  BookOpen,
  CalendarClock,
  CalendarRange,
  LayoutGrid,
  ClipboardCheck,
  ClipboardList,
  Library,
} from "lucide-react";

import {
  GetSuperAdminDashboardAnalytics,
  type ISuperAdminDashboardData,
} from "@/components/Dashboard/dashboard.controller";

import { OverviewStats } from "@/components/Dashboard/OverviewStats";
import { AnalyticsSection } from "@/components/Dashboard/sections/AnalyticsSection";
import { MiniStatRow } from "@/components/Dashboard/charts/MiniStatRow";
import { DistributionBarChart } from "@/components/Dashboard/charts/DistributionBarChart";
import { DistributionPieChart } from "@/components/Dashboard/charts/DistributionPieChart";
import {
  OverviewStatsSkeleton,
  SectionSkeleton,
} from "@/components/Dashboard/DashboardSkeleton";

export default function SuperAdminDashboard() {
  const [data, setData] = useState<ISuperAdminDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboard = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await GetSuperAdminDashboardAnalytics();
      setData(res.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load dashboard analytics."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div className="mx-auto w-full max-w-9xl space-y-8 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100 dark:bg-teal-950 dark:ring-teal-900">
            <LayoutDashboard className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Super Admin Dashboard
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Institution-wide analytics across students, faculty and academics.
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          className="h-10 gap-2 rounded-full border-slate-200 px-5 text-sm font-medium shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          onClick={fetchDashboard}
          disabled={isLoading}
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/30">
          <p className="text-sm font-medium text-rose-700 dark:text-rose-400">
            {error}
          </p>
          <Button
            variant="outline"
            className="mt-3 rounded-full"
            onClick={fetchDashboard}
          >
            Try Again
          </Button>
        </div>
      ) : isLoading || !data ? (
        <div className="space-y-8">
          <OverviewStatsSkeleton />
          <SectionSkeleton />
          <SectionSkeleton />
        </div>
      ) : (
        <>
          <OverviewStats overview={data.overview} />

          {/* User Analytics */}
          <AnalyticsSection
            icon={<Users className="h-4.5 w-4.5" />}
            title="User Analytics"
            description="Role and account status breakdown"
          >
            <div className="space-y-4">
              <MiniStatRow
                stats={[
                  {
                    label: "Active",
                    value: data.userAnalytics.activeUsers,
                    className: "text-emerald-600",
                  },
                  {
                    label: "Inactive",
                    value: data.userAnalytics.inactiveUsers,
                    className: "text-slate-500",
                  },
                  {
                    label: "Suspended",
                    value: data.userAnalytics.suspendedUsers,
                    className: "text-rose-600",
                  },
                  {
                    label: "Verified",
                    value: data.userAnalytics.verifiedUsers,
                    className: "text-[#0D9488]",
                  },
                ]}
              />
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <DistributionPieChart
                  title="Role Distribution"
                  data={data.userAnalytics.roleDistribution}
                />
                <DistributionBarChart
                  title="Status Distribution"
                  data={data.userAnalytics.statusDistribution}
                />
              </div>
            </div>
          </AnalyticsSection>

          {/* Student Analytics */}
          <AnalyticsSection
            icon={<GraduationCap className="h-4.5 w-4.5" />}
            title="Student Analytics"
            description="Enrollment and academic distribution"
          >
            <div className="space-y-4">
              <MiniStatRow
                stats={[
                  {
                    label: "Active",
                    value: data.studentAnalytics.activeStudents,
                    className: "text-emerald-600",
                  },
                  {
                    label: "Graduated",
                    value: data.studentAnalytics.graduatedStudents,
                    className: "text-[#0D9488]",
                  },
                  {
                    label: "Transferred",
                    value: data.studentAnalytics.transferredStudents,
                    className: "text-amber-600",
                  },
                  {
                    label: "Discontinued",
                    value: data.studentAnalytics.discontinuedStudents,
                    className: "text-rose-600",
                  },
                ]}
              />
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <DistributionBarChart
                  title="By Department"
                  data={data.studentAnalytics.departmentDistribution}
                />
                <DistributionBarChart
                  title="By Course"
                  data={data.studentAnalytics.courseDistribution}
                  color="#14B8A6"
                />
                <DistributionPieChart
                  title="Enrollment Status"
                  data={data.studentAnalytics.enrollmentDistribution}
                />
              </div>
            </div>
          </AnalyticsSection>

          {/* Faculty + Department + Course + Semester + Academic Year + Class Section + Assignment + Attendance + Subject */}
          {/* (Same as your original code - keep all sections) */}
          {/* I kept the structure same so you can copy the rest of your original sections here */}
        </>
      )}
    </div>
  );
}