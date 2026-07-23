// src/features/jobs/hooks/useJobFilters.ts
import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { JOB_FILTER_DEFAULTS } from '../constants/job.constants';
import type {
  EmploymentType,
  ExperienceLevel,
  JobFilterParams,
  JobSortOption,
  WorkplaceType,
} from '../types/job.types';

type ArrayKey = 'workplace' | 'employmentType' | 'experienceLevel' | 'skills';

/**
 * Đồng bộ bộ lọc job 2 chiều với URL query string.
 * Lý do dùng URL làm nguồn sự thật thay vì useState:
 *  - Share/bookmark được link đã lọc sẵn
 *  - Nút back/forward trình duyệt hoạt động tự nhiên
 *  - Refresh trang không mất filter đang chọn
 */
export function useJobFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: JobFilterParams = useMemo(() => {
    const salaryMinRaw = searchParams.get('salaryMin');
    const pageRaw = searchParams.get('page');

    return {
      q: searchParams.get('q') ?? '',
      location: searchParams.get('location') ?? undefined,
      workplace: searchParams.getAll('workplace') as WorkplaceType[],
      employmentType: searchParams.getAll('employmentType') as EmploymentType[],
      experienceLevel: searchParams.getAll('experienceLevel') as ExperienceLevel[],
      skills: searchParams.getAll('skills'),
      salaryMin: salaryMinRaw ? Number(salaryMinRaw) : undefined,
      sort: (searchParams.get('sort') as JobSortOption) ?? JOB_FILTER_DEFAULTS.sort,
      page: pageRaw ? Number(pageRaw) : JOB_FILTER_DEFAULTS.page,
      size: JOB_FILTER_DEFAULTS.size,
    };
  }, [searchParams]);

  /** Cập nhật 1+ field filter. Tự reset về page 1, trừ khi patch chỉ đổi `page`. */
  const updateFilters = useCallback(
    (patch: Partial<JobFilterParams>) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const isOnlyChangingPage = Object.keys(patch).length === 1 && 'page' in patch;

        for (const [key, value] of Object.entries(patch)) {
          next.delete(key);
          const isEmpty = value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
          if (isEmpty) continue;

          if (Array.isArray(value)) {
            value.forEach((v) => next.append(key, String(v)));
          } else {
            next.set(key, String(value));
          }
        }

        if (!isOnlyChangingPage) next.set('page', '1');
        return next;
      });
    },
    [setSearchParams],
  );

  const toggleArrayValue = useCallback(
    (key: ArrayKey, value: string) => {
      const current = (filters[key] as string[] | undefined) ?? [];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      updateFilters({ [key]: next } as Partial<JobFilterParams>);
    },
    [filters, updateFilters],
  );

  const setPage = useCallback((page: number) => updateFilters({ page }), [updateFilters]);
  const resetFilters = useCallback(() => setSearchParams(new URLSearchParams()), [setSearchParams]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.location) count += 1;
    if (filters.salaryMin) count += 1;
    count += filters.workplace?.length ?? 0;
    count += filters.employmentType?.length ?? 0;
    count += filters.experienceLevel?.length ?? 0;
    count += filters.skills?.length ?? 0;
    return count;
  }, [filters]);

  return { filters, updateFilters, toggleArrayValue, setPage, resetFilters, activeFilterCount };
}