import { Button } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import {
  AuthCenteredLayout,
  AuthStatusHeader,
  useResendVerificationEmail,
} from "@/features/auth";
import { useResendCooldown } from "@/hooks/useResendCooldown";
import { getErrorMessage } from "@/lib/api/error";
import { ArrowLeft, MailCheck, RotateCw } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface VerifyEmailLocationState {
  email?: string;
}

function VerifyEmailPendingRoute() {
  const location = useLocation();
  const state = location.state as VerifyEmailLocationState | null;
  const email = state?.email;

  const { secondsLeft, isReady, start } = useResendCooldown(60);
  const resendMutation = useResendVerificationEmail();

  const handleResend = () => {
    if (!email || !isReady || resendMutation.isPending) return;

    resendMutation.mutate(email, { onSuccess: () => start() });
  };

  return (
    <AuthCenteredLayout>
      <AuthStatusHeader
        icon={MailCheck}
        tone="brand"
        title="Kiểm tra email của bạn"
        description={
          <>
            Chúng tôi đã gửi liên kết xác minh đến{" "}
            {email ? (
              <span className="font-semibold text-text-primary">{email}</span>
            ) : (
              "email bạn đã đăng ký"
            )}
            . Nhấp vào liên kết trong email để kích hoạt tài khoản.
          </>
        }
      />

      <div className="mt-8 space-y-3">
        {resendMutation.isError ? (
          <div className="rounded-xl border border-error/30 bg-error-subtle px-4 py-3 text-sm font-medium text-error shadow-xs">
            {getErrorMessage(
              resendMutation.error,
              "Không thể gửi lại email. Vui lòng thử lại sau.",
            )}
          </div>
        ) : null}

        {resendMutation.isSuccess ? (
          <div className="rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm font-medium text-success shadow-xs">
            Đã gửi lại email xác minh.
          </div>
        ) : null}

        <Button
          className="h-12 w-full"
          disabled={!email || !isReady || resendMutation.isPending}
          isLoading={resendMutation.isPending}
          onClick={handleResend}
          rightIcon={<RotateCw className="size-4" />}
          size="lg"
          type="button"
          variant="secondary"
        >
          {isReady ? "Gửi lại email xác minh" : `Gửi lại sau ${secondsLeft}s`}
        </Button>

        <Link
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
          to={ROUTES.LOGIN}
        >
          <ArrowLeft className="size-4" />
          Quay lại đăng nhập
        </Link>
      </div>

      <p className="mt-6 text-center text-xs leading-5 text-text-tertiary">
        Không thấy email? Kiểm tra thư mục spam hoặc quảng cáo.
      </p>
    </AuthCenteredLayout>
  );
}

export default VerifyEmailPendingRoute;
