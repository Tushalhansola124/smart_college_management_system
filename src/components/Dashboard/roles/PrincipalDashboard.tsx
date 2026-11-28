"use client";

import { Building2 } from "lucide-react";
import { RoleAnalyticsPage } from "@/components/Dashboard/RoleAnalyticsPage";
import { GetPrincipalDashboardAnalytics } from "@/components/Dashboard/dashboard.controller";

export function PrincipalDashboard() {
  return (
    <RoleAnalyticsPage
      title="Principal Dashboard"
      description="Institution-wide overview across departments, faculty and students."
      icon={Building2}
      fetchFn={GetPrincipalDashboardAnalytics}
    />
  );
}