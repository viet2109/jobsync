import { Button, Skeleton } from "@/components/ui";
import {
  CvUploadCard,
  PersonalInfoForm,
  ProfileCompletionCard,
  ProfileHeader,
  ProfileSectionNav,
  SkillsEditor,
  useCandidateProfile,
} from "@/features/candidate/profile";
import { AlertTriangle, RefreshCw } from "lucide-react";

function ProfileSkeleton() {
  return (
    <div
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
      role="status"
      aria-busy="true"
      aria-label="Đang tải hồ sơ"
    >
      <Skeleton className="h-32 w-full rounded-2xl" />
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-6">
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
        </div>
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
      <span className="sr-only">Đang tải hồ sơ…</span>
    </div>
  );
}

interface ProfileErrorStateProps {
  onRetry: () => void;
}

function ProfileErrorState({ onRetry }: ProfileErrorStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-24 text-center">
      <AlertTriangle className="size-8 text-error" aria-hidden="true" />
      <h2 className="text-lg font-semibold text-text-primary">
        Không tải được hồ sơ
      </h2>
      <p className="text-sm text-text-secondary">
        Có lỗi khi tải thông tin hồ sơ của bạn. Kiểm tra kết nối mạng và thử
        lại.
      </p>
      <Button
        type="button"
        onClick={onRetry}
        leftIcon={<RefreshCw className="size-4" aria-hidden="true" />}
      >
        Thử lại
      </Button>
    </div>
  );
}

export default function CandidateProfilePage() {
  const { data: profile, isLoading, isError, refetch } = useCandidateProfile();

  if (isLoading) return <ProfileSkeleton />;
  if (isError) return <ProfileErrorState onRetry={() => void refetch()} />;

  return (
    <>
      <ProfileHeader
        profile={profile}
        onEditClick={() =>
          document
            .getElementById("personal-info")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      />

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex flex-col gap-6">
          <ProfileSectionNav />
          <PersonalInfoForm profile={profile} />
          <CvUploadCard profile={profile} />
          <SkillsEditor profile={profile} />
        </div>

        {/* Cùng pattern dock+mask như ProfileSectionNav: lg:top-0 khớp đúng
            mép dưới topbar, lg:pt-4 tái tạo khoảng thở bên trong khối sticky,
            lg:bg-background che khe hở lúc cuộn. Chỉ áp dụng từ lg trở lên
            vì dưới lg cột này vốn không sticky. */}
        <aside className="lg:sticky lg:top-0 lg:self-start lg:bg-background lg:pt-4">
          <div className="flex flex-col gap-6">
            <ProfileCompletionCard profile={profile} />
          </div>
        </aside>
      </div>
    </>
  );
}
