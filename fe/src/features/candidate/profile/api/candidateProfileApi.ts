import { http } from "@/lib/api/axios";
import { maybeThrowRandomError, mockDelay } from "@/utils/mock";
import type { PersonalInfoFormValues } from "../schemas/candidateProfileSchemas";
import type {
  CandidateProfile,
  UploadCvResult,
} from "../types/candidate-profile.types";
import {
  deleteMockCv,
  getMockProfile,
  updateMockPersonalInfo,
  updateMockSkills,
  uploadMockCv,
} from "./mock/candidate.mock-query";

const USE_MOCK = import.meta.env.VITE_ENABLE_MOCK === "true";

interface UploadCvOptions {
  onUploadProgress?: (percent: number) => void;
}

/**
 * Candidate profile API only — password / notifications / delete-account
 * thuộc feature settings (không nhét account concerns vào profile).
 */
export const candidateApi = {
  async getCandidateProfile(): Promise<CandidateProfile> {
    if (USE_MOCK) {
      await mockDelay(300, 600);
      maybeThrowRandomError();
      return getMockProfile();
    }
    return http.get<CandidateProfile>("/candidates/me");
  },

  async updatePersonalInfo(
    payload: PersonalInfoFormValues,
  ): Promise<CandidateProfile> {
    if (USE_MOCK) {
      await mockDelay(400, 800);
      maybeThrowRandomError();
      return updateMockPersonalInfo(payload);
    }
    return http.put<CandidateProfile>("/candidates/me", payload);
  },

  async updateSkills(skills: string[]): Promise<CandidateProfile> {
    if (USE_MOCK) {
      await mockDelay(300, 500);
      maybeThrowRandomError();
      return updateMockSkills(skills);
    }
    return http.put<CandidateProfile>("/candidates/me", { skills });
  },

  async uploadCv(
    file: File,
    options: UploadCvOptions = {},
  ): Promise<UploadCvResult> {
    if (USE_MOCK) {
      if (options.onUploadProgress) {
        options.onUploadProgress(20);
        await mockDelay(200, 300);
        options.onUploadProgress(60);
        await mockDelay(200, 300);
        options.onUploadProgress(100);
      }
      await mockDelay(300, 500);
      maybeThrowRandomError();
      return uploadMockCv(file);
    }

    const formData = new FormData();
    formData.append("file", file);

    return http.post<UploadCvResult>("/candidates/me/cv", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (event) => {
        if (!options.onUploadProgress || !event.total) return;
        options.onUploadProgress(
          Math.round((event.loaded * 100) / event.total),
        );
      },
    });
  },

  async deleteCv(): Promise<void> {
    if (USE_MOCK) {
      await mockDelay(300, 600);
      maybeThrowRandomError();
      return deleteMockCv();
    }
    return http.delete<void>("/candidates/me/cv");
  },
};
