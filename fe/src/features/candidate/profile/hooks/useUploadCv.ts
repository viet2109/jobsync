import { QUERY_KEYS } from "@/config/query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { candidateApi } from "../api/candidateProfileApi";
import type { CandidateProfile, UploadCvResult } from "../types/candidate-profile.types";

/**
 * `useMutation` không có state progress sẵn (đó là tính chất streaming của
 * XHR/axios). Progress được quản lý bằng `useState` cục bộ, cập nhật qua
 * callback `onUploadProgress` của axios.
 */
export function useUploadCv() {
  const queryClient = useQueryClient();
  const [progress, setProgress] = useState(0);

  const mutation = useMutation<UploadCvResult, Error, File>({
    mutationFn: (file) => {
      setProgress(0);
      return candidateApi.uploadCv(file, { onUploadProgress: setProgress });
    },
    onSuccess: (result) => {
      // BE trả { cvUrl, parsedSkills[] } chứ không phải full CandidateProfile,
      // nên merge thủ công vào cache thay vì setQueryData ghi đè toàn bộ.
      queryClient.setQueryData<CandidateProfile>(
        QUERY_KEYS.CANDIDATE_PROFILE.ME,
        (previous) =>
          previous
            ? {
                ...previous,
                cvFileUrl: result.cvUrl,
                cvParsedAt: new Date().toISOString(),
                cvParsedSkills: result.parsedSkills,
              }
            : previous,
      );
      toast.success(
        "Tải CV thành công — hệ thống đang phân tích để tính match score",
      );
    },
    onError: (error) => {
      toast.error(error.message || "Tải CV thất bại, vui lòng thử lại");
    },
    onSettled: () => setProgress(0),
  });

  return { ...mutation, progress };
}
