import { QUERY_KEYS } from "@/config/query-keys";
import { useQuery } from "@tanstack/react-query";
import { candidateApi } from "../api/candidateProfileApi";
import type { CandidateProfile } from "../types/candidate-profile.types";

export function useCandidateProfile() {
  return useQuery<CandidateProfile>({
    queryKey: QUERY_KEYS.CANDIDATE_PROFILE.ME,
    queryFn: candidateApi.getCandidateProfile,
    staleTime: 5 * 60 * 1000, // 5 phút — profile không đổi liên tục, tránh refetch thừa
  });
}
