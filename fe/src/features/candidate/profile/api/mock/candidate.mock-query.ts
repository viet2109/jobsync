import type { PersonalInfoFormValues } from "../../schemas/candidateProfileSchemas";
import type {
  CandidateProfile,
  UploadCvResult,
} from "../../types/candidate-profile.types";

export let mockProfile: CandidateProfile = {
  fullName: "Nguyen Van A",
  headline: "Software Engineer",
  phone: "0901234567",
  location: "Ho Chi Minh City",
  bio: "Đam mê xây dựng hệ thống React & Spring Boot hiệu năng cao.",
  linkedinUrl: "https://linkedin.com/in/nguyenvana",
  githubUrl: "https://github.com/nguyenvana",
  portfolioUrl: "https://nguyenvana.dev",
  cvFileUrl: "https://jobsync.s3.amazonaws.com/cvs/mock-cv.pdf",
  cvFileName: "NguyenVanA_CV.pdf",
  cvUploadedAt: new Date().toISOString(),
  cvParsedAt: new Date().toISOString(),
  cvParsedSkills: ["React", "TypeScript", "Node.js"],
  skills: ["Java", "Spring Boot", "RESTful API", "SQL"],
};

export async function getMockProfile(): Promise<CandidateProfile> {
  return mockProfile;
}

export async function updateMockPersonalInfo(
  payload: PersonalInfoFormValues,
): Promise<CandidateProfile> {
  mockProfile = {
    ...mockProfile,
    ...payload,
  };
  return mockProfile;
}

export async function updateMockSkills(
  skills: string[],
): Promise<CandidateProfile> {
  mockProfile = {
    ...mockProfile,
    skills,
  };
  return mockProfile;
}

export async function uploadMockCv(file: File): Promise<UploadCvResult> {
  const newCvUrl = "https://jobsync.s3.amazonaws.com/cvs/" + file.name;
  const mockNewSkills = ["Docker", "AWS"];

  mockProfile = {
    ...mockProfile,
    cvFileUrl: newCvUrl,
    cvFileName: file.name,
    cvUploadedAt: new Date().toISOString(),
    cvParsedAt: new Date().toISOString(),
    cvParsedSkills: mockNewSkills,
  };

  return {
    cvUrl: newCvUrl,
    parsedSkills: mockNewSkills,
  };
}

export async function deleteMockCv(): Promise<void> {
  mockProfile = {
    ...mockProfile,
    cvFileUrl: null,
    cvFileName: null,
    cvUploadedAt: null,
    cvParsedAt: null,
    cvParsedSkills: [],
  };
}
