"use client";

import { Users } from "lucide-react";
import { RoleAnalyticsPage } from "@/components/Dashboard/RoleAnalyticsPage";
import { GetHODDashboardAnalytics } from "@/components/Dashboard/dashboard.controller";

export function HODDashboard() {
  return (
    <RoleAnalyticsPage
      title="HOD Dashboard"
      description="Department-level overview of students, faculty and subjects."
      icon={Users}
      fetchFn={GetHODDashboardAnalytics}
    />
  );
}