import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import { Button, FormMessage, Input, Label } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import {
  AuthCenteredLayout,
  AuthStatusHeader,
  useResetPassword,
} from "@/features/auth";
import { getErrorMessage } from "@/lib/api/error";
import { cn } from "@/utils/cn";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Mật khẩu phải có ít nhất 8 ký tự.")
      .regex(/[A-Z]/, "Mật khẩu cần ít nhất một chữ hoa.")
      .regex(/[0-9]/, "Mật khẩu cần ít nhất một chữ số.")
      .regex(/[^A-Za-z0-9]/, "Mật khẩu cần ít nhất một ký tự đặc biệt."),
    confirmPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mật khẩu xác nhận chưa khớp.",
  });

type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

type ViewState = "form" | "invalid" | "success";

const easeOut = [0.16, 1, 0.3, 1] as const;

function ResetPasswordRoute() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const [viewState, setViewState] = useState<ViewState>(
    token ? "form" : "invalid",
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const resetPasswordMutation = useResetPassword();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const password = watch("password");

  const passwordRules = useMemo(
    () => [
      { label: "Ít nhất 8 ký tự", isMet: password.length >= 8 },
      { label: "Có ít nhất 1 chữ hoa", isMet: /[A-Z]/.test(password) },
      { label: "Có ít nhất 1 chữ số", isMet: /[0-9]/.test(password) },
      {
        label: "Có ít nhất 1 ký tự đặc biệt",
        isMet: /[^A-Za-z0-9]/.test(password),
      },
    ],
    [password],
  );

  const onSubmit = (values: ResetPasswordValues) => {
    if (!token) {
      setViewState("invalid");
      return;
    }

    resetPasswordMutation.mutate(
      { token, newPassword: values.password },
      { onSuccess: () => setViewState("success") },
    );
  };

  return (
    <AuthCenteredLayout>
      <AnimatePresence mode="wait" initial={false}>
        {viewState === "invalid" ? (
          <motion.div
            key="invalid"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            <AuthStatusHeader
              icon={AlertTriangle}
              tone="error"
              title="Liên kết không hợp lệ"
              description="Liên kết đặt lại mật khẩu đã hết hạn hoặc không còn hiệu lực. Vui lòng yêu cầu một liên kết mới."
            />

            <div className="mt-8 space-y-3">
              <Button
                className="h-12 w-full shadow-brand"
                onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
                rightIcon={<ArrowRight className="size-4" />}
                size="lg"
                type="button"
                variant="gradient"
              >
                Yêu cầu liên kết mới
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
              title="Đặt lại mật khẩu thành công"
              description="Mật khẩu của bạn đã được cập nhật. Hãy đăng nhập lại bằng mật khẩu mới."
            />

            <div className="mt-8">
              <Button
                className="h-12 w-full shadow-brand"
                onClick={() => navigate(ROUTES.LOGIN, { replace: true })}
                rightIcon={<ArrowRight className="size-4" />}
                size="lg"
                type="button"
                variant="gradient"
              >
                Đăng nhập ngay
              </Button>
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
              icon={LockKeyhole}
              tone="brand"
              title="Đặt lại mật khẩu"
              description="Tạo mật khẩu mới cho tài khoản của bạn."
            />

            <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <Label htmlFor="password">Mật khẩu mới</Label>
                <Input
                  autoComplete="new-password"
                  autoFocus
                  className="group h-12 rounded-xl border-border-default bg-surface pl-11 pr-12 text-sm text-text-primary shadow-xs transition-all duration-200 placeholder:text-text-tertiary hover:border-border-strong focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10"
                  id="password"
                  leftIcon={
                    <LockKeyhole className="size-4 text-text-tertiary transition-colors duration-200 group-focus-within:text-primary" />
                  }
                  {...register("password")}
                  placeholder="Tối thiểu 8 ký tự"
                  required
                  type={showPassword ? "text" : "password"}
                  rightIcon={
                    <button
                      aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                      className="flex size-8 items-center justify-center rounded-lg text-text-tertiary transition-all duration-200 hover:bg-surface-hover hover:text-text-primary"
                      onClick={() => setShowPassword((current) => !current)}
                      type="button"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  }
                />
                <FormMessage variant="error">{errors.password?.message}</FormMessage>

                <div className="rounded-xl border border-border-default/80 bg-surface-muted/50 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                    <ShieldCheck className="size-3.5" />
                    Mật khẩu cần có
                  </p>
                  <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5">
                    {passwordRules.map((rule) => (
                      <li
                        className={cn(
                          "flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium leading-tight transition-colors duration-200",
                          rule.isMet
                            ? "bg-success/10 text-success"
                            : "text-text-tertiary",
                        )}
                        key={rule.label}
                      >
                        <span
                          className={cn(
                            "flex size-3.5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                            rule.isMet
                              ? "border-success bg-success text-white"
                              : "border-border-default/80 text-transparent",
                          )}
                        >
                          <Check className="size-2.5" strokeWidth={3} />
                        </span>
                        <span>{rule.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Xác nhận mật khẩu mới</Label>
                <Input
                  autoComplete="new-password"
                  className="group h-12 rounded-xl border-border-default bg-surface pl-11 pr-12 text-sm text-text-primary shadow-xs transition-all duration-200 placeholder:text-text-tertiary hover:border-border-strong focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10"
                  id="confirmPassword"
                  leftIcon={
                    <ShieldCheck className="size-4 text-text-tertiary transition-colors duration-200 group-focus-within:text-primary" />
                  }
                  {...register("confirmPassword")}
                  placeholder="Nhập lại mật khẩu mới"
                  required
                  type={showConfirmPassword ? "text" : "password"}
                  rightIcon={
                    <button
                      aria-label={
                        showConfirmPassword
                          ? "Ẩn mật khẩu xác nhận"
                          : "Hiện mật khẩu xác nhận"
                      }
                      className="flex size-8 items-center justify-center rounded-lg text-text-tertiary transition-all duration-200 hover:bg-surface-hover hover:text-text-primary"
                      onClick={() =>
                        setShowConfirmPassword((current) => !current)
                      }
                      type="button"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  }
                />
                <FormMessage variant="error">
                  {errors.confirmPassword?.message}
                </FormMessage>
              </div>

              <AnimatePresence mode="wait">
                {resetPasswordMutation.isError ? (
                  <motion.div
                    key="reset-password-error"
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
                        resetPasswordMutation.error,
                        "Không thể đặt lại mật khẩu. Liên kết có thể đã hết hạn.",
                      )}
                    </FormMessage>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <Button
                className="h-12 w-full shadow-brand transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                isLoading={resetPasswordMutation.isPending}
                rightIcon={<ArrowRight className="size-4" />}
                size="lg"
                type="submit"
                variant="gradient"
              >
                Đặt lại mật khẩu
              </Button>

              <p className="text-center text-xs text-text-tertiary">
                Liên kết bị lỗi hoặc hết hạn?{" "}
                <Link
                  className="font-semibold text-primary hover:text-primary-hover"
                  to={ROUTES.FORGOT_PASSWORD}
                >
                  Yêu cầu liên kết mới
                </Link>
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthCenteredLayout>
  );
}

export default ResetPasswordRoute;