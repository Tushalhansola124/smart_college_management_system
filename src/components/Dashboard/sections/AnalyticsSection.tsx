interface AnalyticsSectionProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function AnalyticsSection({ icon, title, description, children }: AnalyticsSectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-[#0D9488] ring-1 ring-inset ring-teal-100">
          {icon}
        </div>
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900">{title}</h2>
          {description && <p className="text-xs text-slate-500">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}