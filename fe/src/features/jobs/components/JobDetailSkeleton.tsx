import { Card, Skeleton, SkeletonText } from "@/components/ui";

export function JobDetailSkeleton() {
  return (
    <div
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8"
      role="status"
      aria-busy="true"
      aria-label="Đang tải chi tiết việc làm"
    >
      <Skeleton className="mb-5 h-4 w-40" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <Skeleton className="size-16 shrink-0 rounded-2xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          </Card>

          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="space-y-3 p-6">
              <Skeleton className="h-5 w-40" />
              <SkeletonText lines={3} />
            </Card>
          ))}
        </div>

        <div className="space-y-4">
          <Card className="space-y-3 p-5">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </Card>
          <Card className="space-y-3 p-5">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="size-11 rounded-xl" />
          </Card>
        </div>
      </div>

      <span className="sr-only">Đang tải chi tiết việc làm…</span>
    </div>
  );
}
