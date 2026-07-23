import { Card, Skeleton } from "@/components/ui";

interface JobListSkeletonProps {
  count?: number;
}

export function JobListSkeleton({ count = 6 }: JobListSkeletonProps) {
  return (
    <div
      className="grid grid-cols-1 gap-4 lg:grid-cols-2"
      role="status"
      aria-busy="true"
      aria-label="Đang tải danh sách việc làm"
    >
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-1 items-start gap-3">
              <Skeleton className="size-12 shrink-0 rounded-xl" />
              <div className="flex-1 space-y-2 pt-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-7 w-16 rounded-full" />
          </div>
          <div className="mt-4 flex gap-3">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-28" />
          </div>
          <div className="mt-3 flex gap-1.5">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-12 rounded-full" />
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-32" />
          </div>
        </Card>
      ))}
      <span className="sr-only">Đang tải danh sách việc làm…</span>
    </div>
  );
}
