import { ROUTES } from "@/config/routes";
import { ROLES, type Role } from "@/features/auth";
import type { LucideIcon } from "lucide-react";
import {
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  FileText,
  Flag,
  LayoutDashboard,
  PlusCircle,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
  UsersRound,
} from "lucide-react";

export interface NavItem {
  /** Key ổn định cho React list (không phụ thuộc `to`) */
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
  /**
   * Feature đã chốt trong IA nhưng chưa mount route / chưa làm UI.
   * Render disabled + badge "Sắp có" — không điều hướng.
   */
  comingSoon?: boolean;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

/**
 * Nav chrome PublicLayout theo trạng thái auth.
 *
 * Guest: marketing + browse
 * Auth: không link landing OnlyGuest (`/`) — browse + marketing phụ
 */
export function getPublicNav(isAuthenticated: boolean): NavItem[] {
  const browseAndInfo: NavItem[] = [
    {
      id: "public-jobs",
      label: "Việc làm",
      to: ROUTES.JOBS,
      icon: BriefcaseBusiness,
    },
    {
      id: "public-how",
      label: "Cách hoạt động",
      to: ROUTES.HOW_IT_WORKS,
      icon: Sparkles,
      comingSoon: true,
    },
    {
      id: "public-about",
      label: "Về JobSync",
      to: ROUTES.ABOUT,
      icon: Target,
      comingSoon: true,
    },
  ];

  if (isAuthenticated) {
    return browseAndInfo;
  }

  return [
    {
      id: "public-home",
      label: "Trang chủ",
      to: ROUTES.HOME,
      icon: LayoutDashboard,
      end: true,
    },
    ...browseAndInfo,
  ];
}

/** @deprecated Dùng getPublicNav(false) */
export const PUBLIC_NAV: NavItem[] = getPublicNav(false);

/**
 * Sidebar workspace đầy đủ theo role.
 * Item `comingSoon` = feature roadmap, chưa triển khai.
 */
export function getDashboardNav(role?: Role | null): NavSection[] {
  const sharedExplore: NavSection = {
    title: "Khám phá",
    items: [
      {
        id: "explore-jobs",
        label: "Việc làm công khai",
        to: ROUTES.JOBS,
        icon: BriefcaseBusiness,
      },
    ],
  };

  const sharedAccount: NavSection = {
    title: "Tài khoản",
    items: [
      {
        id: "account-notifications",
        label: "Thông báo",
        to: ROUTES.NOTIFICATIONS,
        icon: Bell,
        comingSoon: true,
      },
      {
        id: "account-settings",
        label: "Cài đặt",
        to: ROUTES.ACCOUNT_SETTINGS,
        icon: Settings,
        comingSoon: true,
      },
    ],
  };

  switch (role) {
    case ROLES.RECRUITER:
      return [
        {
          title: "Tuyển dụng",
          items: [
            {
              id: "rec-dashboard",
              label: "Dashboard",
              to: ROUTES.RECRUITER.DASHBOARD,
              icon: LayoutDashboard,
              end: true,
            },
            {
              id: "rec-my-jobs",
              label: "Tin đã đăng",
              to: ROUTES.RECRUITER.MY_JOBS,
              icon: FileText,
            },
            {
              id: "rec-create-job",
              label: "Tạo việc làm",
              to: ROUTES.RECRUITER.CREATE_JOB,
              icon: PlusCircle,
            },
            {
              id: "rec-candidates",
              label: "Tìm ứng viên",
              to: ROUTES.RECRUITER.CANDIDATES,
              icon: Search,
              comingSoon: true,
            },
          ],
        },
        {
          title: "Công ty",
          items: [
            {
              id: "rec-company",
              label: "Hồ sơ công ty",
              to: ROUTES.RECRUITER.COMPANY,
              icon: Building2,
              comingSoon: true,
            },
            {
              id: "rec-settings",
              label: "Cài đặt tuyển dụng",
              to: ROUTES.RECRUITER.SETTINGS,
              icon: Settings,
              comingSoon: true,
            },
          ],
        },
        sharedExplore,
        sharedAccount,
      ];

    case ROLES.ADMIN:
      return [
        {
          title: "Hệ thống",
          items: [
            {
              id: "admin-dashboard",
              label: "Tổng quan",
              to: ROUTES.ADMIN.DASHBOARD,
              icon: ShieldCheck,
              end: true,
            },
            {
              id: "admin-users",
              label: "Người dùng",
              to: ROUTES.ADMIN.USERS,
              icon: UsersRound,
            },
            {
              id: "admin-jobs",
              label: "Tin tuyển dụng",
              to: ROUTES.ADMIN.JOBS,
              icon: BriefcaseBusiness,
            },
            {
              id: "admin-moderation",
              label: "Kiểm duyệt",
              to: ROUTES.ADMIN.MODERATION,
              icon: Flag,
              comingSoon: true,
            },
            {
              id: "admin-reports",
              label: "Báo cáo & thống kê",
              to: ROUTES.ADMIN.REPORTS,
              icon: Target,
              comingSoon: true,
            },
          ],
        },
        {
          title: "Cấu hình",
          items: [
            {
              id: "admin-settings",
              label: "Cài đặt hệ thống",
              to: ROUTES.ADMIN.SETTINGS,
              icon: Settings,
              comingSoon: true,
            },
          ],
        },
        sharedExplore,
        sharedAccount,
      ];

    case ROLES.CANDIDATE:
    default:
      return [
        {
          title: "Tìm việc",
          items: [
            {
              id: "cand-jobs",
              label: "Việc làm",
              to: ROUTES.JOBS,
              icon: BriefcaseBusiness,
            },
            {
              id: "cand-matches",
              label: "Gợi ý match",
              to: ROUTES.CANDIDATE.MATCHES,
              icon: Sparkles,
              comingSoon: true,
            },
            {
              id: "cand-saved",
              label: "Đã lưu",
              to: ROUTES.CANDIDATE.SAVED_JOBS,
              icon: Bookmark,
              comingSoon: true,
            },
          ],
        },
        {
          title: "Ứng tuyển",
          items: [
            {
              id: "cand-applications",
              label: "Đơn ứng tuyển",
              to: ROUTES.CANDIDATE.APPLICATIONS,
              icon: ClipboardList,
            },
            {
              id: "cand-profile",
              label: "Hồ sơ & CV",
              to: ROUTES.CANDIDATE.PROFILE,
              icon: UserRound,
            },
          ],
        },
        {
          title: "Tài khoản",
          items: [
            {
              id: "cand-settings",
              label: "Cài đặt",
              to: ROUTES.SETTINGS.ROOT,
              icon: Settings,
            },
            {
              id: "cand-notifications",
              label: "Thông báo",
              to: ROUTES.NOTIFICATIONS,
              icon: Bell,
              comingSoon: true,
            },
          ],
        },
      ];
  }
}

export function getRoleLabel(role?: Role | null): string {
  switch (role) {
    case ROLES.RECRUITER:
      return "Nhà tuyển dụng";
    case ROLES.ADMIN:
      return "Quản trị viên";
    case ROLES.CANDIDATE:
      return "Ứng viên";
    default:
      return "Khách";
  }
}

export function getUserInitials(fullName?: string | null): string {
  if (!fullName?.trim()) return "?";
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
