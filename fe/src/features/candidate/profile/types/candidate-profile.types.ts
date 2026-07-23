/** Shape trả về từ GET/PUT /candidates/me — đối chiếu với DTO Java khi BE implement */
export interface CandidateProfile {
  fullName: string;
  headline: string;
  phone: string;
  location: string;
  bio: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  cvFileUrl: string | null;
  cvFileName: string | null;
  cvUploadedAt: string | null; // ISO date string
  cvParsedAt: string | null; // null = BE đang xử lý embedding/parse
  cvParsedSkills: string[]; // skill BE tự trích xuất từ CV
  skills: string[];
}

/** Kết quả trả về từ POST /candidates/me/cv */
export interface UploadCvResult {
  cvUrl: string;
  parsedSkills: string[];
}
