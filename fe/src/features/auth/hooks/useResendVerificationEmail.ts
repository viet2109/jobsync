import { useMutation } from "@tanstack/react-query";
import { authApi } from "../api/authApi";

export function useResendVerificationEmail() {
  return useMutation({
    mutationFn: authApi.resendVerificationEmail,
  });
}