import {
  EmptyState,
  JobCard,
  JobFilters,
  JobListSkeleton,
  JobSearchBar,
  Pagination,
  useJobFilters,
  useJobs,
  type Job,
} from "@/features/jobs";
import { getErrorMessage } from "@/lib/api/error";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export default function JobListRoute() {
  const {
    filters,
    updateFilters,
    toggleArrayValue,
    setPage,
    resetFilters,
    activeFilterCount,
  } = useJobFilters();
  const { data, isLoading, isError, error, isPlaceholderData } =
    useJobs(filters);
  const [isMobileFilterOpen, setMobileFilterOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
          Tìm việc làm phù hợp với bạn
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Gợi ý dựa trên kỹ năng và hồ sơ — lọc theo mức lương, hình thức làm
          việc và độ phù hợp.
        </p>
      </header>

      <div className="mb-6">
        <JobSearchBar
          filters={filters}
          onUpdateFilters={updateFilters}
          activeFilterCount={activeFilterCount}
          onToggleFilterPanel={() => setMobileFilterOpen(true)}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="min-w-0">
          <JobFilters
            filters={filters}
            onUpdateFilters={updateFilters}
            onToggleArrayValue={toggleArrayValue}
            onReset={resetFilters}
            activeFilterCount={activeFilterCount}
            isMobileOpen={isMobileFilterOpen}
            onCloseMobile={() => setMobileFilterOpen(false)}
          />
        </aside>

        <section className="min-w-0">
          {isLoading && !data ? (
            <JobListSkeleton />
          ) : isError ? (
            <EmptyState
              variant="error"
              description={getErrorMessage(error)}
              actionLabel="Thử lại"
              onAction={resetFilters}
            />
          ) : !data || data.items.length === 0 ? (
            <EmptyState
              actionLabel={activeFilterCount > 0 ? "Xoá bộ lọc" : undefined}
              onAction={activeFilterCount > 0 ? resetFilters : undefined}
            />
          ) : (
            <>
              <div className="mb-4 flex items-center justify-between gap-3 text-sm text-text-tertiary">
                <p>
                  <span className="font-medium text-text-secondary">
                    {data.meta.total}
                  </span>{" "}
                  việc làm
                  {isPlaceholderData ? " · đang cập nhật…" : null}
                </p>
              </div>

              <AnimatePresence mode="popLayout">
                <ul className="grid gap-4">
                  {data.items.map((job: Job) => (
                    <motion.li
                      key={job.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <JobCard job={job} />
                    </motion.li>
                  ))}
                </ul>
              </AnimatePresence>

              <div className="mt-8">
                <Pagination
                  page={data.meta.page}
                  totalPages={data.meta.totalPages}
                  onPageChange={setPage}
                />
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
