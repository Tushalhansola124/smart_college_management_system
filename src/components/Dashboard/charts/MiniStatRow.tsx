interface MiniStat {
  label: string;
  value: number;
  className?: string;
}

interface MiniStatRowProps {
  stats: MiniStat[];
}

export function MiniStatRow({ stats }: MiniStatRowProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-slate-200/80 bg-slate-50/60 px-4 py-3"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{stat.label}</p>
          <p className={`mt-1 text-xl font-bold tabular-nums ${stat.className ?? "text-slate-900"}`}>
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}