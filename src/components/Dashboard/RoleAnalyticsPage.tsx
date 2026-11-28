"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { GenericAnalyticsRenderer } from "@/components/Dashboard/GenericAnalyticsRenderer";
import { OverviewStatsSkeleton, SectionSkeleton } from "@/components/Dashboard/DashboardSkeleton";
import type { IRoleDashboardResponse } from "@/components/Dashboard/dashboard.controller";

interface RoleAnalyticsPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
  fetchFn: () => Promise<IRoleDashboardResponse<Record<string, unknown>>>;
}

export function RoleAnalyticsPage({ title, description, icon: Icon, fetchFn }: RoleAnalyticsPageProps) {
  const [data, setData] = useState<Record<string, unknown> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetchFn();
      if (res.success) {
        setData(res.data ?? {});
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard analytics.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    (async () => {
      if (ignore) return;
      await fetchData();
    })();
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto w-full max-w-9xl space-y-6 px-4 py-6 sm:px-6 lg:px-10 xl:px-12">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
            <Icon className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
            <p className="text-sm text-slate-500">{description}</p>
          </div>
        </div>

        <Button
          variant="outline"
          className="h-10 gap-2 rounded-full border-slate-200 px-5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          onClick={fetchData}
          disabled={isLoading}
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-medium text-rose-700">{error}</p>
          <Button variant="outline" className="mt-3 rounded-full" onClick={fetchData}>
            Try Again
          </Button>
        </div>
      ) : isLoading || !data ? (
        <div className="space-y-8">
          <OverviewStatsSkeleton />
          <SectionSkeleton />
        </div>
      ) : (
        <GenericAnalyticsRenderer data={data} />
      )}
    </div>
  );
}