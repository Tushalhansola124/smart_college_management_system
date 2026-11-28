"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DistributionBarChart } from "@/components/Dashboard/charts/DistributionBarChart";
import type { IAnalyticsDistribution } from "@/components/Dashboard/dashboard.controller";

function humanizeKey(key: string): string {
  const withSpaces = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ");
  return withSpaces.charAt(0).toUpperCase() + withSpaces.slice(1);
}

function isDistributionArray(value: unknown): value is IAnalyticsDistribution[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        "label" in item &&
        "count" in item &&
        typeof (item as Record<string, unknown>).label === "string" &&
        typeof (item as Record<string, unknown>).count === "number"
    )
  );
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const CHART_COLORS = ["#0D9488", "#14B8A6", "#0F766E", "#2DD4BF", "#5EEAD4"];

interface GenericAnalyticsRendererProps {
  /** Raw, untyped data returned by a role analytics endpoint. */
  data: Record<string, unknown>;
  /** How deep we've recursed into nested objects (limits recursion, sizes headings). */
  depth?: number;
}

/**
 * Renders an unknown analytics payload into a readable dashboard without
 * assuming any specific field names:
 * - number/boolean fields  -> stat cards
 * - string fields          -> small info cards
 * - { label, count }[]     -> bar chart
 * - other arrays           -> a card showing the record count
 * - nested objects         -> a titled sub-section, recursed (max depth 2)
 *
 * This exists only because the Principal/HOD/Faculty/Student analytics
 * response shapes haven't been shared yet. Once real field names are known,
 * replace the relevant role dashboard with named stat cards/charts like the
 * Super Admin dashboard uses.
 */
export function GenericAnalyticsRenderer({ data, depth = 0 }: GenericAnalyticsRendererProps) {
  const entries = Object.entries(data ?? {});

  const numericEntries = entries.filter(([, v]) => typeof v === "number" || typeof v === "boolean");
  const stringEntries = entries.filter(([, v]) => typeof v === "string");
  const distributionEntries = entries.filter(([, v]) => isDistributionArray(v));
  const otherArrayEntries = entries.filter(([, v]) => Array.isArray(v) && !isDistributionArray(v));
  const nestedObjectEntries = entries.filter(([, v]) => isPlainObject(v));

  if (entries.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-sm text-slate-400">
        No data available.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {numericEntries.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {numericEntries.map(([key, value]) => (
            <div key={key} className="rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {humanizeKey(key)}
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                {typeof value === "boolean" ? (value ? "Yes" : "No") : String(value)}
              </p>
            </div>
          ))}
        </div>
      )}

      {stringEntries.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {stringEntries.map(([key, value]) => (
            <div key={key} className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {humanizeKey(key)}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-800">{String(value)}</p>
            </div>
          ))}
        </div>
      )}

      {distributionEntries.length > 0 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {distributionEntries.map(([key, value], index) => (
            <DistributionBarChart
              key={key}
              title={humanizeKey(key)}
              data={value as IAnalyticsDistribution[]}
              color={CHART_COLORS[index % CHART_COLORS.length]}
            />
          ))}
        </div>
      )}

      {otherArrayEntries.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherArrayEntries.map(([key, value]) => {
            const arr = value as unknown[];
            return (
              <Card key={key} className="rounded-2xl border border-slate-200/80 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-slate-700">
                    {humanizeKey(key)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-slate-900">{arr.length}</p>
                  <p className="text-xs text-slate-500">record{arr.length === 1 ? "" : "s"}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {nestedObjectEntries.length > 0 &&
        depth < 2 &&
        nestedObjectEntries.map(([key, value]) => (
          <div key={key} className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800">{humanizeKey(key)}</h3>
            <GenericAnalyticsRenderer data={value as Record<string, unknown>} depth={depth + 1} />
          </div>
        ))}
    </div>
  );
}