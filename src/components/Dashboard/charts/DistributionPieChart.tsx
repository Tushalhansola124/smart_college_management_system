"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { IAnalyticsDistribution } from "@/components/Dashboard/dashboard.controller";

interface DistributionPieChartProps {
  title: string;
  data: IAnalyticsDistribution[];
}

const PALETTE = ["#0D9488", "#14B8A6", "#5EEAD4", "#0F766E", "#2DD4BF", "#99F6E4", "#134E4A"];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-md">
      <p className="text-xs font-medium text-slate-500">{payload[0].name}</p>
      <p className="text-sm font-semibold text-slate-900">{payload[0].value}</p>
    </div>
  );
}

export function DistributionPieChart({ title, data }: DistributionPieChartProps) {
  const hasData = data && data.length > 0 && data.some((d) => d.count > 0);

  return (
    <Card className="rounded-2xl border border-slate-200/80 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold text-slate-700">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="label"
                cx="50%"
                cy="46%"
                innerRadius={50}
                outerRadius={78}
                paddingAngle={2}
                strokeWidth={0}
              >
                {data.map((_, index) => (
                  <Cell key={index} fill={PALETTE[index % PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 11, color: "#64748B" }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[240px] items-center justify-center text-sm text-slate-400">
            No data available.
          </div>
        )}
      </CardContent>
    </Card>
  );
}