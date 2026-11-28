"use client";

import { GraduationCap } from "lucide-react";
import { RoleAnalyticsPage } from "@/components/Dashboard/RoleAnalyticsPage";
import { GetStudentDashboardAnalytics } from "@/components/Dashboard/dashboard.controller";

export function StudentDashboard() {
  return (
    <RoleAnalyticsPage
      title="My Dashboard"
      description="Your academic overview, attendance and assignments."
      icon={GraduationCap}
      fetchFn={GetStudentDashboardAnalytics}
    />
  );
}