import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function OverviewStatsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <Card key={i} className="rounded-2xl border border-slate-200/80 shadow-sm">
          <CardContent className="flex items-center justify-between p-5">
            <div className="space-y-2">
              <Skeleton className="h-3 w-20 rounded-full" />
              <Skeleton className="h-7 w-12 rounded-md" />
            </div>
            <Skeleton className="h-10 w-10 rounded-lg" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function SectionSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-5 w-40 rounded-md" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="rounded-2xl border border-slate-200/80 shadow-sm">
            <CardHeader className="pb-2">
              <Skeleton className="h-4 w-28 rounded-md" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-52 w-full rounded-lg" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}