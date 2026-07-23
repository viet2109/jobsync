// src/features/jobs/api/mock/jobs.mock-query.ts
import { maybeThrowRandomError, MockApiError } from "@/utils/mock";
import { JOB_FILTER_DEFAULTS } from "../../constants/job.constants";
import type {
  Job,
  JobFilterParams,
  JobSortOption,
  PaginatedJobs,
} from "../../types/job.types";
import { findMockJob, getMockJobsDb, updateMockJob } from "./jobs.seed";

/** ===== READ: list + filter + sort + paginate ===== */
export function queryMockJobs(params: JobFilterParams): PaginatedJobs {
  maybeThrowRandomError();

  const {
    q = "",
    location,
    workplace,
    employmentType,
    experienceLevel,
    skills,
    salaryMin,
    sort = JOB_FILTER_DEFAULTS.sort,
    page = JOB_FILTER_DEFAULTS.page,
    size = JOB_FILTER_DEFAULTS.size,
  } = params;

  let result = [...getMockJobsDb()];

  if (q.trim()) {
    const keyword = q.trim().toLowerCase();
    result = result.filter(
      (job) =>
        job.title.toLowerCase().includes(keyword) ||
        job.company.name.toLowerCase().includes(keyword) ||
        job.skills.some((skill) => skill.toLowerCase().includes(keyword)),
    );
  }

  if (location?.trim()) {
    const loc = location.trim().toLowerCase();
    result = result.filter((job) =>
      job.location.city.toLowerCase().includes(loc),
    );
  }

  if (workplace?.length) {
    result = result.filter((job) => workplace.includes(job.location.workplace));
  }

  if (employmentType?.length) {
    result = result.filter((job) =>
      employmentType.includes(job.employmentType),
    );
  }

  if (experienceLevel?.length) {
    result = result.filter((job) =>
      experienceLevel.includes(job.experienceLevel),
    );
  }

  if (skills?.length) {
    result = result.filter((job) =>
      skills.every((skill) =>
        job.skills.some(
          (jobSkill) => jobSkill.toLowerCase() === skill.toLowerCase(),
        ),
      ),
    );
  }

  if (salaryMin) {
    result = result.filter(
      (job) => job.salary.visible && job.salary.max >= salaryMin,
    );
  }

  result = sortMockJobs(result, sort);

  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * size;
  const items = result.slice(start, start + size);

  return { items, meta: { page: safePage, size, total, totalPages } };
}

function sortMockJobs(jobs: Job[], sort: JobSortOption): Job[] {
  const copy = [...jobs];
  switch (sort) {
    case "matchScore":
      return copy.sort((a, b) => b.match.score - a.match.score);
    case "newest":
      return copy.sort(
        (a, b) =>
          new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime(),
      );
    case "salaryHigh":
      return copy.sort((a, b) => b.salary.max - a.salary.max);
    case "relevance":
    default:
      // featured lên đầu, sau đó theo match score giảm dần
      return copy.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return b.match.score - a.match.score;
      });
  }
}

/** ===== READ: detail theo id hoặc slug ===== */
export function getMockJobDetail(idOrSlug: string): Job {
  maybeThrowRandomError();
  const job = findMockJob(idOrSlug);
  if (!job) {
    throw new MockApiError(
      "JOB_NOT_FOUND",
      "Không tìm thấy tin tuyển dụng này.",
    );
  }
  return job;
}

/** ===== WRITE: apply ===== */
export function applyMockJob(jobId: string): Job {
  maybeThrowRandomError();
  const job = findMockJob(jobId);
  if (!job) {
    throw new MockApiError(
      "JOB_NOT_FOUND",
      "Không tìm thấy tin tuyển dụng này.",
    );
  }
  if (job.applied) {
    throw new MockApiError(
      "ALREADY_APPLIED",
      "Bạn đã ứng tuyển vào job này rồi.",
    );
  }
  const updated = updateMockJob(job.id, {
    applied: true,
    statistics: {
      ...job.statistics,
      applications: job.statistics.applications + 1,
    },
  });
  return updated as Job;
}

/** ===== WRITE: toggle save/bookmark ===== */
export function toggleSaveMockJob(jobId: string): Job {
  maybeThrowRandomError();
  const job = findMockJob(jobId);
  if (!job) {
    throw new MockApiError(
      "JOB_NOT_FOUND",
      "Không tìm thấy tin tuyển dụng này.",
    );
  }
  const updated = updateMockJob(job.id, { saved: !job.saved });
  return updated as Job;
}
