import { Button, FormMessage, Input, Label } from "@/components/ui";
import { ROUTES } from "@/config/routes";
import { getErrorMessage } from "@/lib/api/error";
import { cn } from "@/utils/cn";
import { authApi } from "../api/authApi";
import { ROLES, type RegisterRequest } from "../types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";

type RegisterRole = RegisterRequest["role"];

const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, "Vui lòng nhập tên."),
    lastName: z.string().trim().min(1, "Vui lòng nhập họ."),
    email: z.string().trim().email("Email không hợp lệ."),
    password: z
      .string()
      .min(8, "Mật khẩu phải có ít nhất 8 ký tự.")
      .regex(/[A-Z]/, "Mật khẩu cần ít nhất một chữ hoa.")
      .regex(/[0-9]/, "Mật khẩu cần ít nhất một chữ số.")
      .regex(/[^A-Za-z0-9]/, "Mật khẩu cần ít nhất một ký tự đặc biệt."),
    confirmPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu."),
    role: z.enum([ROLES.CANDIDATE, ROLES.RECRUITER]),
    acceptTerms: z.boolean().refine((value) => value, {
      message: "Bạn cần đồng ý với điều khoản sử dụng để tạo tài khoản.",
    }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Mật khẩu xác nhận chưa khớp.",
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

interface RoleOption {
  value: RegisterRole;
  title: string;
  description: string;
  icon: typeof UserRound;
}

const roleOptions: RoleOption[] = [
  {
    value: ROLES.CANDIDATE,
    title: "Ứng viên",
    description: "Tìm việc phù hợp với kỹ năng và mục tiêu nghề nghiệp.",
    icon: UserRound,
  },
  {
    value: ROLES.RECRUITER,
    title: "Nhà tuyển dụng",
    description: "Đăng tin và tìm ứng viên sát yêu cầu tuyển dụng.",
    icon: BriefcaseBusiness,
  },
];

const initialFormState: RegisterFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: ROLES.CANDIDATE,
  acceptTerms: false,
};

export function RegisterForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: initialFormState,
  });

  const password = watch("password");
  const selectedRole = watch("role");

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

  const registerMutation = useMutation({
    mutationKey: ["auth", "register"],
    mutationFn: (values: RegisterFormValues) =>
      authApi.register({
        email: values.email.trim(),
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        password: values.password,
        role: values.role,
      }),
    onSuccess: ({ email, message }) => {
      toast.success(message, {
        description: `Kiểm tra hộp thư ${email} để xác thực tài khoản.`,
      });

      navigate(ROUTES.VERIFY_EMAIL_PENDING, {
        replace: true,
        state: { email },
      });
    },
  });

  const onSubmit = (values: RegisterFormValues) => {
    registerMutation.reset();
    registerMutation.mutate(values);
  };

  const errorMessage = registerMutation.error
    ? getErrorMessage(
        registerMutation.error,
        "Không thể tạo tài khoản. Vui lòng thử lại sau.",
      )
    : null;

  return (
    <>
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-3 sm:grid-cols-2">
          {roleOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedRole === option.value;

            return (
              <motion.button
                aria-pressed={isSelected}
                className={cn(
                  "group relative rounded-2xl border p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isSelected
                    ? "border-primary bg-primary-subtle shadow-sm"
                    : "border-border-default bg-surface hover:border-border-strong hover:shadow-md",
                )}
                key={option.value}
                onClick={() =>
                  setValue("role", option.value, { shouldValidate: true })
                }
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="register-role-glow"
                    className="absolute inset-0 rounded-2xl ring-1 ring-primary/25"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                ) : null}
                <span
                  className={cn(
                    "relative flex size-10 items-center justify-center rounded-xl transition-colors",
                    isSelected
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-muted text-text-secondary group-hover:bg-surface",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className="relative mt-3 block text-sm font-semibold text-text-primary">
                  {option.title}
                </span>
                <span className="relative mt-1 block text-xs leading-5 text-text-secondary">
                  {option.description}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="lastName">Họ</Label>
            <Input
              autoComplete="family-name"
              className="h-12 rounded-xl border-border-default bg-surface text-sm text-text-primary shadow-xs transition-all duration-200 placeholder:text-text-tertiary hover:border-border-strong focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10"
              id="lastName"
              {...register("lastName")}
              placeholder="Nguyễn"
              required
            />
            <FormMessage variant="error">
              {errors.lastName?.message}
            </FormMessage>
          </div>

          <div className="space-y-2">
            <Label htmlFor="firstName">Tên</Label>
            <Input
              autoComplete="given-name"
              className="h-12 rounded-xl border-border-default bg-surface text-sm text-text-primary shadow-xs transition-all duration-200 placeholder:text-text-tertiary hover:border-border-strong focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10"
              id="firstName"
              {...register("firstName")}
              placeholder="Văn A"
              required
            />
            <FormMessage variant="error">
              {errors.firstName?.message}
            </FormMessage>
          </div>
        </div>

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
          <Label htmlFor="password">Mật khẩu</Label>
          <Input
            autoComplete="new-password"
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
          <Label htmlFor="confirmPassword">Xác nhận mật khẩu</Label>
          <Input
            autoComplete="new-password"
            className="group h-12 rounded-xl border-border-default bg-surface pl-11 pr-12 text-sm text-text-primary shadow-xs transition-all duration-200 placeholder:text-text-tertiary hover:border-border-strong focus:border-border-focus focus:outline-none focus:ring-4 focus:ring-primary/10"
            id="confirmPassword"
            leftIcon={
              <ShieldCheck className="size-4 text-text-tertiary transition-colors duration-200 group-focus-within:text-primary" />
            }
            {...register("confirmPassword")}
            placeholder="Nhập lại mật khẩu"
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
                onClick={() => setShowConfirmPassword((current) => !current)}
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

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border-default/80 bg-surface-muted/60 px-4 py-3.5 text-sm text-text-secondary transition-all duration-200 hover:border-border-strong hover:bg-surface-hover hover:shadow-xs">
          <input
            className="mt-0.5 size-4 rounded border-border-default accent-primary"
            {...register("acceptTerms")}
            type="checkbox"
          />
          <span>
            Tôi đồng ý với điều khoản sử dụng và chính sách bảo mật của JobSync.
          </span>
        </label>

        <FormMessage variant="error">{errors.acceptTerms?.message}</FormMessage>

        <AnimatePresence mode="wait">
          {errorMessage ? (
            <motion.div
              key="register-error"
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
          isLoading={registerMutation.isPending}
          rightIcon={<ArrowRight className="size-4" />}
          size="lg"
          type="submit"
          variant="gradient"
        >
          Tạo tài khoản
        </Button>
      </form>

      <p className="mt-7 text-center text-sm text-text-secondary">
        Đã có tài khoản?{" "}
        <Link
          className="font-semibold text-primary transition-colors hover:text-primary-hover"
          to={ROUTES.LOGIN}
        >
          Đăng nhập
        </Link>
      </p>
    </>
  );
}


