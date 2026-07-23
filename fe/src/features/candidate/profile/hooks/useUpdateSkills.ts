import { QUERY_KEYS } from "@/config/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { candidateApi } from "../api/candidateProfileApi";
import type { CandidateProfile } from "../types/candidate-profile.types";

export function useUpdateSkills() {
  const queryClient = useQueryClient();

  return useMutation<CandidateProfile, Error, string[]>({
    mutationFn: candidateApi.updateSkills,
    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(QUERY_KEYS.CANDIDATE_PROFILE.ME, updatedProfile);
      toast.success(
        "Đã cập nhật kỹ năng — match score các job sẽ được tính lại",
      );
    },
    onError: (error) => {
      toast.error(error.message || "Không lưu được danh sách kỹ năng");
    },
  });
}
