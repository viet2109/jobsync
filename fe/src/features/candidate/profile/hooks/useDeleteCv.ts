import { QUERY_KEYS } from "@/config/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { candidateApi } from "../api/candidateProfileApi";
import type { CandidateProfile } from "../types/candidate-profile.types";

export function useDeleteCv() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: candidateApi.deleteCv,
    onSuccess: () => {
      queryClient.setQueryData<CandidateProfile>(
        QUERY_KEYS.CANDIDATE_PROFILE.ME,
        (previous) =>
          previous
            ? {
                ...previous,
                cvFileUrl: null,
                cvFileName: null,
                cvParsedAt: null,
                cvParsedSkills: [],
              }
            : previous,
      );
      toast.success("Đã gỡ CV");
    },
    onError: (error) => {
      toast.error(error.message || "Không gỡ được CV");
    },
  });
}
