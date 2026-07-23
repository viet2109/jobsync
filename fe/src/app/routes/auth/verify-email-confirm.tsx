import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import {
  AuthCenteredLayout,
  AuthStatusHeader,
  useVerifyEmail,
} from "@/features/auth";
import { getErrorMessage } from "@/lib/api/error";

type ViewState = "verifying" | "success" | "error";

const easeOut = [0.16, 1, 0.3, 1] as const;
const AUTO_REDIRECT_SECONDS = 5;

function VerifyEmailConfirmRoute() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const verifyMutation = useVerifyEmail(token);
  const [secondsToRedirect, setSecondsToRedirect] = useState(
    AUTO_REDIRECT_SECONDS,
  );

  const viewState: ViewState = !token
    ? "error"
    : verifyMutation.isSuccess
      ? "success"
      : verifyMutation.isError
        ? "error"
        : "verifying";

  const errorMessage = !token
    ? "Liên kết xác minh không hợp lệ hoặc thiếu thông tin cần thiết."
    : verifyMutation.isError
      ? getErrorMessage(
          verifyMutation.error,
          "Liên kết xác minh không hợp lệ hoặc đã hết hạn.",
        )
      : "Liên kết xác minh không hợp lệ hoặc đã hết hạn.";

  // Tự động chuyển sang trang đăng nhập sau khi xác minh thành công.
  // replace: true để URL chứa token (đã dùng, không còn hiệu lực) không
  // nằm lại trong history — tránh việc bấm "back" quay lại trang lỗi.
  useEffect(() => {
    if (viewState !== "success") return;

    if (secondsToRedirect <= 0) {
      navigate(ROUTES.LOGIN, { replace: true });
      return;
    }

    const timeoutId = setTimeout(() => {
      setSecondsToRedirect((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [viewState, secondsToRedirect, navigate]);

  return (
    <AuthCenteredLayout>
      <AnimatePresence mode="wait" initial={false}>
        {viewState === "verifying" ? (
          <motion.div
            key="verifying"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <AuthStatusHeader
              icon={Loader2}
              iconClassName="animate-spin"
              tone="brand"
              title="Đang xác minh email"
              description="Vui lòng đợi trong giây lát, chúng tôi đang xác minh liên kết của bạn."
            />
          </motion.div>
        ) : viewState === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <AuthStatusHeader
              icon={CheckCircle2}
              tone="success"
              title="Xác minh email thành công"
              description="Tài khoản của bạn đã được kích hoạt. Bạn có thể đăng nhập ngay bây giờ."
            />

            <div className="mt-8 space-y-3">
              <Button
                className="h-12 w-full shadow-brand transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                onClick={() => navigate(ROUTES.LOGIN, { replace: true })}
                rightIcon={<ArrowRight className="size-4" />}
                size="lg"
                type="button"
                variant="gradient"
              >
                Đăng nhập ngay
              </Button>

              <p className="text-center text-xs text-text-tertiary">
                Tự động chuyển đến trang đăng nhập sau {secondsToRedirect}s...
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <AuthStatusHeader
              icon={AlertTriangle}
              tone="error"
              title="Xác minh email thất bại"
              description={errorMessage}
            />

            <div className="mt-8">
              <ButtonLink
                className="h-12 w-full shadow-brand transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                rightIcon={<ArrowRight className="size-4" />}
                size="lg"
                to={ROUTES.LOGIN}
                variant="gradient"
              >
                Về trang đăng nhập
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthCenteredLayout>
  );
}

export default VerifyEmailConfirmRoute;