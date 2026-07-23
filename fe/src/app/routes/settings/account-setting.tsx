import {
  Button,
  Card,
  CardContent,
  CardHeader,
  FormField,
  Input,
  Skeleton,
} from "@/components";
import {
  AvatarUploader,
  displayNameSchema,
  useAccountProfile,
  useUpdateDisplayName,
  useUploadAvatar,
  type DisplayNameFormValues,
} from "@/features/settings";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

function DisplayNameForm({ displayName }: { displayName: string | null }) {
  const updateDisplayName = useUpdateDisplayName();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<DisplayNameFormValues>({
    resolver: zodResolver(displayNameSchema),
    defaultValues: { displayName: displayName ?? "" },
  });

  useEffect(() => {
    reset({ displayName: displayName ?? "" });
  }, [displayName, reset]);

  const onSubmit = (values: DisplayNameFormValues) => {
    updateDisplayName.mutate(values.displayName);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FormField
        id="displayName"
        label="Tên hiển thị"
        error={errors.displayName?.message}
      >
        <Input
          id="displayName"
          placeholder="Tên hiển thị của bạn"
          {...register("displayName")}
        />
      </FormField>
      <Button
        type="submit"
        size="sm"
        disabled={!isDirty || isSubmitting || updateDisplayName.isPending}
        isLoading={updateDisplayName.isPending}
      >
        Lưu thay đổi
      </Button>
    </form>
  );
}

export function AccountSettingsRoute() {
  const { data: profile, isLoading } = useAccountProfile();
  const uploadAvatar = useUploadAvatar();

  if (isLoading || !profile) {
    return (
      <Card>
        <CardContent className="space-y-4 py-8">
          <Skeleton className="h-20 w-20 rounded-full" />
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold text-text-primary">
            Ảnh đại diện
          </h2>
          <p className="text-sm text-text-tertiary">
            Ảnh dùng chung trên toàn hệ thống.
          </p>
        </CardHeader>
        <CardContent>
          <AvatarUploader
            fullName={profile.displayName ?? profile.email}
            avatarUrl={profile.avatarUrl}
            onUpload={(file) => uploadAvatar.mutateAsync(file)}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-base font-semibold text-text-primary">
            Thông tin tài khoản
          </h2>
          <p className="text-sm text-text-tertiary">
            Email đăng nhập không đổi tại đây. Cập nhật tên hiển thị bên dưới.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs font-medium text-text-tertiary">Email</p>
            <p className="mt-1 text-sm text-text-primary">{profile.email}</p>
          </div>
          <DisplayNameForm displayName={profile.displayName} />
        </CardContent>
      </Card>
    </div>
  );
}

export default AccountSettingsRoute;
