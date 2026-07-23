// src/features/jobs/api/jobsApi.ts
// Giả định file cấu hình axios của bạn đặt tại "@/lib/api/axios" hoặc tương tự.
// Hãy điều chỉnh lại đường dẫn import "http" nếu cần.
import { http } from "@/lib/api/axios";
import { mockDelay } from "@/utils/mock";
import type {
  ApplyJobPayload,
  Job,
  JobFilterParams,
  PaginatedJobs,
} from "../types/job.types";
import {
  applyMockJob,
  getMockJobDetail,
  queryMockJobs,
  toggleSaveMockJob,
} from "./mock/jobs.mock-query";

/**
 * Cờ bật/tắt mock — đổi bằng .env, KHÔNG sửa code hooks/components.
 * Pattern giống candidateProfileApi / authApi / accountApi.
 * .env → VITE_ENABLE_MOCK=true
 */
const USE_MOCK = import.meta.env.VITE_ENABLE_MOCK === "true";

/**
 * jobsApi — public API của feature jobs.
 * Chữ ký hàm (tham số, Promise<T> trả về) GIỐNG HỆT dù chạy mock hay backend thật,
 * nên hooks ở lớp trên không bao giờ cần biết đang chạy chế độ nào.
 *
 * Random error được ném trong mock-query (maybeThrowRandomError),
 * delay network nằm ở tầng API này.
 */
export const jobsApi = {
  async getJobs(params: JobFilterParams): Promise<PaginatedJobs> {
    if (USE_MOCK) {
      await mockDelay(300, 800);
      return queryMockJobs(params);
    }

    return http.get<PaginatedJobs>("/jobs", {
      params: serializeFilterParams(params),
    });
  },

  async getJobById(idOrSlug: string): Promise<Job> {
    if (USE_MOCK) {
      await mockDelay(300, 700);
      return getMockJobDetail(idOrSlug);
    }

    return http.get<Job>(`/jobs/${idOrSlug}`);
  },

  async applyToJob(payload: ApplyJobPayload): Promise<Job> {
    const { jobId, coverLetter } = payload;
    if (USE_MOCK) {
      await mockDelay(500, 1100);
      return applyMockJob(jobId);
    }

    return http.post<Job>(`/jobs/${jobId}/apply`, {
      coverLetter,
    });
  },

  async toggleSaveJob(jobId: string): Promise<Job> {
    if (USE_MOCK) {
      await mockDelay(150, 350);
      return toggleSaveMockJob(jobId);
    }

    return http.post<Job>(`/jobs/${jobId}/save`);
  },
};

function serializeFilterParams(params: JobFilterParams) {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, v]) =>
        v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0),
    ),
  );
}
