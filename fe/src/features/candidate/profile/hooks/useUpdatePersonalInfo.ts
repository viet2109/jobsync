import { QUERY_KEYS } from "@/config/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { candidateApi } from "../api/candidateProfileApi";
import type { PersonalInfoFormValues } from "../schemas/candidateProfileSchemas";
import type { CandidateProfile } from "../types/candidate-profile.types";

export function useUpdatePersonalInfo() {
  const queryClient = useQueryClient();

  return useMutation<CandidateProfile, Error, PersonalInfoFormValues>({
    mutationFn: candidateApi.updatePersonalInfo,
    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(QUERY_KEYS.CANDIDATE_PROFILE.ME, updatedProfile);
      toast.success("Đã lưu thông tin cá nhân");
    },
    onError: (error) => {
      toast.error(error.message || "Không lưu được thông tin cá nhân");
    },
  });
}
