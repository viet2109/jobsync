// ─── Public API — consumers import ONLY from `@/features/candidate/profile` ───

// Components
export { CvPreviewModal } from "./components/CvPreviewModal";
export { CvUploadCard } from "./components/CvUploadCard";
export { PersonalInfoForm } from "./components/PersonalInfoForm";
export { ProfileCompletionCard } from "./components/ProfileCompletionCard";
export { ProfileHeader } from "./components/ProfileHeader";
export { ProfileSectionNav } from "./components/ProfileSectionNav";
export { SkillsEditor } from "./components/SkillsEditor";

// Hooks
export { useCandidateProfile } from "./hooks/useCandidateProfile";
export { useDeleteCv } from "./hooks/useDeleteCv";
export { useUpdatePersonalInfo } from "./hooks/useUpdatePersonalInfo";
export { useUpdateSkills } from "./hooks/useUpdateSkills";
export { useUploadCv } from "./hooks/useUploadCv";

// Types
export type {
  CandidateProfile,
  UploadCvResult,
} from "./types/candidate-profile.types";

// Utils
export {
  getInitials,
  getProfileChecklist,
  getProfileCompletionPercent,
  type ChecklistItem,
} from "./utils/profileCompletion";
