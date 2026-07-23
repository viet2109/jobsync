import {
    Button,
    Card,
    CardContent,
    CardHeader,
    FormField,
    Input,
} from "@/components/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useChangePassword } from "../hooks/useAccountSettings";
import {
    changePasswordSchema,
    type ChangePasswordFormValues,
} from "../schemas/accountSchema";

function PasswordVisibilityToggle({
  visible,
  onToggle,
  label,
}: {
  visible: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={visible ? `Ẩn ${label}` : `Hiện ${label}`}
      className="flex size-8 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-surface-hover hover:text-text-primary"
      onClick={onToggle}
    >
      {visible ? (
        <EyeOff className="size-4" aria-hidden="true" />
      ) : (
        <Eye className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}

export function ChangePasswordForm() {
  const changePassword = useChangePassword();
  const [visibleFields, setVisibleFields] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: ChangePasswordFormValues) => {
    changePassword.mutate(
      {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      },
      { onSuccess: () => reset() },
    );
  };

  const toggleVisibility = (field: keyof typeof visibleFields) => {
    setVisibleFields((current) => ({
      ...current,
      [field]: !current[field],
    }));
  };

  const isSaving = isSubmitting || changePassword.isPending;

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <h3 className="text-sm font-semibold text-text-primary">
          Đổi mật khẩu
        </h3>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <FormField
            id="currentPassword"
            label="Mật khẩu hiện tại"
            required
            error={errors.currentPassword?.message}
          >
            <Input
              id="currentPassword"
              type={visibleFields.currentPassword ? "text" : "password"}
              autoComplete="current-password"
              invalid={Boolean(errors.currentPassword)}
              rightIcon={
                <PasswordVisibilityToggle
                  visible={visibleFields.currentPassword}
                  onToggle={() => toggleVisibility("currentPassword")}
                  label="mật khẩu hiện tại"
                />
              }
              {...register("currentPassword")}
            />
          </FormField>

          <div className="hidden sm:block" />

          <FormField
            id="newPassword"
            label="Mật khẩu mới"
            required
            error={errors.newPassword?.message}
          >
            <Input
              id="newPassword"
              type={visibleFields.newPassword ? "text" : "password"}
              autoComplete="new-password"
              invalid={Boolean(errors.newPassword)}
              rightIcon={
                <PasswordVisibilityToggle
                  visible={visibleFields.newPassword}
                  onToggle={() => toggleVisibility("newPassword")}
                  label="mật khẩu mới"
                />
              }
              {...register("newPassword")}
            />
          </FormField>

          <FormField
            id="confirmPassword"
            label="Xác nhận mật khẩu mới"
            required
            error={errors.confirmPassword?.message}
          >
            <Input
              id="confirmPassword"
              type={visibleFields.confirmPassword ? "text" : "password"}
              autoComplete="new-password"
              invalid={Boolean(errors.confirmPassword)}
              rightIcon={
                <PasswordVisibilityToggle
                  visible={visibleFields.confirmPassword}
                  onToggle={() => toggleVisibility("confirmPassword")}
                  label="xác nhận mật khẩu"
                />
              }
              {...register("confirmPassword")}
            />
          </FormField>

          <div className="sm:col-span-2">
            <Button type="submit" disabled={isSaving} isLoading={isSaving}>
              Đổi mật khẩu
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default ChangePasswordForm;
