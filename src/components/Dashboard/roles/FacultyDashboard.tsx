"use client";

import { UserCog } from "lucide-react";
import { RoleAnalyticsPage } from "@/components/Dashboard/RoleAnalyticsPage";
import { GetFacultyDashboardAnalytics } from "@/components/Dashboard/dashboard.controller";

export function FacultyDashboard() {
  return (
    <RoleAnalyticsPage
      title="Faculty Dashboard"
      description="Your assigned subjects, classes and attendance overview."
      icon={UserCog}
      fetchFn={GetFacultyDashboardAnalytics}
    />
  );
}