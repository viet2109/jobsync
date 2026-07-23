import { Button, FormMessage, Input, Label } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import {
  AuthCenteredLayout,
  AuthStatusHeader,
  useRequestPasswordReset,
} from "@/features/auth";
import { useResendCooldown } from "@/hooks/useResendCooldown";
import { getErrorMessage } from "@/lib/api/error";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, KeyRound, Mail, MailCheck, RotateCw } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { z } from "zod";

const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Email không hợp lệ."),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

const easeOut = [0.16, 1, 0.3, 1] as const;

function ForgotPasswordRoute() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const { secondsLeft, isReady, start } = useResendCooldown(60);
  const resetRequestMutation = useRequestPasswordReset();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (values: ForgotPasswordValues) => {
    const email = values.email.trim();

    resetRequestMutation.mutate(email, {
      onSuccess: () => {
        setSubmittedEmail(email);
        start();
      },
    });
  };

  const handleResend = () => {
    if (!submittedEmail || !isReady || resetRequestMutation.isPending) return;

    resetRequestMutation.mutate(submittedEmail, { onSuccess: () => start() });
  };

  return (
    <AuthCenteredLayout>
      <AnimatePresence mode="wait" initial={false}>
        {submittedEmail ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <AuthStatusHeader
              icon={MailCheck}
              tone="accent"
              title="Đã gửi liên kết đặt lại"
              description={
                <>
                  Kiểm tra email{" "}
                  <span className="font-semibold text-text-primary">
                    {submittedEmail}
                  </span>{" "}
                  và nhấp vào liên kết để đặt lại mật khẩu. Liên kết có hiệu lực
                  trong 15 phút.
                </>
              }
            />

            <div className="mt-8 space-y-3">
              {resetRequestMutation.isError ? (
                <div className="rounded-xl border border-error/30 bg-error-subtle px-4 py-3 text-sm font-medium text-error shadow-xs">
                  {getErrorMessage(
                    resetRequestMutation.error,
                    "Không thể gửi email đặt lại mật khẩu. Vui lòng thử lại sau.",
                  )}
                </div>
              ) : null}

              <Button
                className="h-12 w-full"
                disabled={!isReady || resetRequestMutation.isPending}
                isLoading={resetRequestMutation.isPending}
                onClick={handleResend}
                rightIcon={<RotateCw className="size-4" />}
                size="lg"
                type="button"
                variant="secondary"
              >
                {isReady ? "Gửi lại liên kết" : `Gửi lại sau ${secondsLeft}s`}
              </Button>

              <Link
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                to={ROUTES.LOGIN}
              >
                <ArrowLeft className="size-4" />
                Quay lại đăng nhập
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <AuthStatusHeader
              icon={KeyRound}
              tone="brand"
              title="Quên mật khẩu?"
              description="Nhập email đã đăng ký, chúng tôi sẽ gửi liên kết để bạn đặt lại mật khẩu."
            />

            <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  autoComplete="email"
                  autoFocus
                  className="group h-12 rounded-xl border-border-default bg-surface pl-11 text-sm text-text-primary shadow-xs transition-all duration-200 placeholder:text-text-tertiary hover:border-border-strong focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10"
                  id="email"
                  leftIcon={
                    <Mail className="size-4 text-text-tertiary transition-colors duration-200 group-focus-within:text-primary" />
                  }
                  {...register("email")}
                  placeholder="ban@company.com"
                  required
                  type="email"
                />
                <FormMessage variant="error">
                  {errors.email?.message}
                </FormMessage>
              </div>

              <AnimatePresence mode="wait">
                {resetRequestMutation.isError ? (
                  <motion.div
                    key="forgot-password-error"
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -6, height: 0 }}
                    className="overflow-hidden"
                  >
                    <FormMessage
                      className="rounded-xl border border-error/30 bg-error-subtle px-4 py-3 text-sm font-medium shadow-xs"
                      variant="error"
                    >
                      {getErrorMessage(
                        resetRequestMutation.error,
                        "Không thể gửi email đặt lại mật khẩu. Vui lòng thử lại sau.",
                      )}
                    </FormMessage>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <Button
                className="h-12 w-full shadow-brand transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                isLoading={resetRequestMutation.isPending}
                size="lg"
                type="submit"
                variant="gradient"
              >
                Gửi liên kết đặt lại
              </Button>
            </form>

            <Link
              className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              to={ROUTES.LOGIN}
            >
              <ArrowLeft className="size-4" />
              Quay lại đăng nhập
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthCenteredLayout>
  );
}

export default ForgotPasswordRoute;
