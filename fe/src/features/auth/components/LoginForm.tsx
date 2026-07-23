import { Button, FormMessage, Input, Label } from "@/components/ui";
import { QUERY_KEYS } from "@/config/query-keys";
import { ROUTES } from "@/config/routes";
import { getErrorMessage } from "@/lib/api/error";
import { authApi } from "../api/authApi";
import { useAuth } from "../hooks/useAuth";
import { getHomePath, isGuestOnlyPath } from "../utils/getHomePath";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().trim().email("Email không hợp lệ."),
  password: z.string().min(1, "Vui lòng nhập mật khẩu."),
  remember: z.boolean(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const initialFormValues: LoginFormValues = {
  email: "",
  password: "",
  remember: false,
};

export function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setAuth } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: initialFormValues,
  });

  const remember = watch("remember");

  const loginMutation = useMutation({
    mutationKey: QUERY_KEYS.AUTH.CURRENT_USER,
    mutationFn: (values: LoginFormValues) =>
      authApi.login({
        email: values.email.trim(),
        password: values.password,
      }),
    onSuccess: ({ user, accessToken }) => {
      setAuth(user, accessToken);
      toast.success("Đăng nhập thành công!");

      const fromPath = (
        location.state as {
          from?: { pathname?: string; search?: string };
        } | null
      )?.from?.pathname;
      const fromSearch =
        (
          location.state as {
            from?: { pathname?: string; search?: string };
          } | null
        )?.from?.search ?? "";

      if (fromPath && !isGuestOnlyPath(fromPath)) {
        navigate(`${fromPath}${fromSearch}`, { replace: true });
        return;
      }

      navigate(getHomePath(user.role), { replace: true });
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    loginMutation.reset();
    loginMutation.mutate(values);
  };

  const errorMessage = loginMutation.error
    ? getErrorMessage(
        loginMutation.error,
        "Không thể đăng nhập. Vui lòng kiểm tra lại email và mật khẩu.",
      )
    : null;

  return (
    <>
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            autoComplete="email"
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
          <FormMessage variant="error">{errors.email?.message}</FormMessage>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="password">Mật khẩu</Label>
            <Link
              className="text-sm font-medium text-primary transition-colors hover:text-primary-hover"
              to={ROUTES.FORGOT_PASSWORD}
            >
              Quên mật khẩu?
            </Link>
          </div>
          <Input
            autoComplete="current-password"
            className="group h-12 rounded-xl border-border-default bg-surface pl-11 pr-12 text-sm text-text-primary shadow-xs transition-all duration-200 placeholder:text-text-tertiary hover:border-border-strong focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10"
            id="password"
            leftIcon={
              <LockKeyhole className="size-4 text-text-tertiary transition-colors duration-200 group-focus-within:text-primary" />
            }
            {...register("password")}
            placeholder="Nhập mật khẩu"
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
        </div>

        <label className="group flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-border-default/80 bg-surface-muted/60 px-4 py-3.5 text-sm transition-all duration-200 hover:border-border-strong hover:bg-surface-hover hover:shadow-xs">
          <span className="flex items-center gap-3 text-text-secondary">
            <input
              {...register("remember")}
              checked={remember}
              className="size-4 rounded border-border-default accent-primary"
              type="checkbox"
            />
            Ghi nhớ phiên đăng nhập
          </span>
          <ShieldCheck className="size-4 text-accent transition-transform duration-200 group-hover:scale-110" />
        </label>

        <AnimatePresence mode="wait">
          {errorMessage ? (
            <motion.div
              key="login-error"
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              className="overflow-hidden"
            >
              <FormMessage
                className="rounded-xl border border-error/30 bg-error-subtle px-4 py-3 text-sm font-medium shadow-xs"
                variant="error"
              >
                {errorMessage}
              </FormMessage>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <Button
          className="h-12 w-full shadow-brand transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          isLoading={loginMutation.isPending}
          rightIcon={<ArrowRight className="size-4" />}
          size="lg"
          type="submit"
          variant="gradient"
        >
          Đăng nhập
        </Button>
      </form>

      <p className="mt-7 text-center text-sm text-text-secondary">
        Chưa có tài khoản?{" "}
        <Link
          className="font-semibold text-primary transition-colors hover:text-primary-hover"
          to={ROUTES.REGISTER}
        >
          Tạo tài khoản mới
        </Link>
      </p>
    </>
  );
}


