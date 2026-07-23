import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  FormField,
  Input,
  Textarea,
} from "@/components/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useUpdatePersonalInfo } from "../hooks/useUpdatePersonalInfo";
import {
  personalInfoSchema,
  type PersonalInfoFormValues,
} from "../schemas/candidateProfileSchemas";
import type { CandidateProfile } from "../types/candidate-profile.types";

interface PersonalInfoFormProps {
  profile: CandidateProfile | undefined;
}

const DEFAULT_VALUES: PersonalInfoFormValues = {
  fullName: "",
  phone: "",
  location: "",
  headline: "",
  bio: "",
  linkedinUrl: "",
  githubUrl: "",
  portfolioUrl: "",
};

export function PersonalInfoForm({ profile }: PersonalInfoFormProps) {
  const updatePersonalInfo = useUpdatePersonalInfo();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<PersonalInfoFormValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const hasHydrated = useRef(false);

  // `profile` chỉ có sau khi query fetch xong (page render form ngay cả khi
  // đang loading), nên cần reset lại form values 1 lần khi data về tới.
  //
  // Chỉ đồng bộ khi: (a) lần đầu có data, hoặc (b) form hiện đang "sạch"
  // (không có edit dở dang). Nếu KHÔNG guard bằng isDirty, bất kỳ refetch
  // nền nào của query này (refetchOnWindowFocus, invalidate sau 1 mutation
  // khác cùng cache key...) cũng sẽ gọi reset() và âm thầm xoá mất input
  // người dùng đang gõ dở mà chưa kịp lưu.
  useEffect(() => {
    if (!profile) return;
    if (hasHydrated.current && isDirty) return;

    reset({ ...DEFAULT_VALUES, ...profile });
    hasHydrated.current = true;
  }, [profile, isDirty, reset]);

  const bioLength = watch("bio")?.length ?? 0;

  const onSubmit = (values: PersonalInfoFormValues) => {
    // Reset ngay bằng values vừa submit thành công thay vì chờ query
    // refetch/invalidate rồi mới đồng bộ lại qua effect ở trên — tránh
    // khoảng trễ isDirty=true kéo dài sau khi lưu.
    updatePersonalInfo.mutate(values, {
      onSuccess: () => reset(values),
    });
  };

  const isSaving = isSubmitting || updatePersonalInfo.isPending;

  return (
    <Card
      id="personal-info"
      aria-labelledby="personal-info-heading"
      className="scroll-mt-32 rounded-2xl"
    >
      <CardHeader>
        <h2
          id="personal-info-heading"
          className="text-lg font-semibold tracking-tight text-text-primary"
        >
          Thông tin cá nhân
        </h2>
        <CardDescription>
          Thông tin này hiển thị cho nhà tuyển dụng khi bạn ứng tuyển.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <FormField
            id="fullName"
            label="Họ và tên"
            required
            error={errors.fullName?.message}
          >
            <Input
              id="fullName"
              type="text"
              invalid={Boolean(errors.fullName)}
              {...register("fullName")}
            />
          </FormField>

          <FormField
            id="phone"
            label="Số điện thoại"
            error={errors.phone?.message}
          >
            <Input
              id="phone"
              type="tel"
              placeholder="0912345678"
              invalid={Boolean(errors.phone)}
              {...register("phone")}
            />
          </FormField>

          <FormField
            id="location"
            label="Địa điểm"
            error={errors.location?.message}
          >
            <Input
              id="location"
              type="text"
              placeholder="Nha Trang, Khánh Hoà"
              invalid={Boolean(errors.location)}
              {...register("location")}
            />
          </FormField>

          <FormField
            id="headline"
            label="Headline"
            error={errors.headline?.message}
          >
            <Input
              id="headline"
              type="text"
              placeholder="Java Developer đang tìm cơ hội Fresher/Junior"
              invalid={Boolean(errors.headline)}
              {...register("headline")}
            />
          </FormField>

          <div className="sm:col-span-2">
            <FormField
              id="bio"
              label="Giới thiệu bản thân"
              error={errors.bio?.message}
              hint={`${bioLength}/500 ký tự`}
            >
              <Textarea
                id="bio"
                rows={4}
                className="resize-none"
                invalid={Boolean(errors.bio)}
                {...register("bio")}
              />
            </FormField>
          </div>

          <FormField
            id="linkedinUrl"
            label="LinkedIn"
            error={errors.linkedinUrl?.message}
          >
            <Input
              id="linkedinUrl"
              type="url"
              placeholder="https://linkedin.com/in/..."
              invalid={Boolean(errors.linkedinUrl)}
              {...register("linkedinUrl")}
            />
          </FormField>

          <FormField
            id="githubUrl"
            label="GitHub"
            error={errors.githubUrl?.message}
          >
            <Input
              id="githubUrl"
              type="url"
              placeholder="https://github.com/..."
              invalid={Boolean(errors.githubUrl)}
              {...register("githubUrl")}
            />
          </FormField>

          <FormField
            id="portfolioUrl"
            label="Portfolio"
            error={errors.portfolioUrl?.message}
          >
            <Input
              id="portfolioUrl"
              type="url"
              placeholder="https://..."
              invalid={Boolean(errors.portfolioUrl)}
              {...register("portfolioUrl")}
            />
          </FormField>

          <div className="flex items-center gap-3 sm:col-span-2">
            <Button
              type="submit"
              disabled={!isDirty || isSaving}
              isLoading={isSaving}
            >
              Lưu thay đổi
            </Button>
            {isDirty && !isSaving ? (
              <span className="text-sm text-text-tertiary">
                Có thay đổi chưa lưu
              </span>
            ) : null}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}