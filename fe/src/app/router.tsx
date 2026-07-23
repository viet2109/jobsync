import { ROUTES } from "@/config/routes";
import {
  AuthBootstrapper,
  OnlyGuest,
  RequireAuth,
  RequireRole,
  ROLES,
  type Role,
} from "@/features/auth";
import {
  AuthLayout,
  DashboardLayout,
  MinimalLayout,
  PublicLayout,
} from "@/layouts";

import { lazy, useEffect, type ReactNode } from "react";
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router-dom";

function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <AuthBootstrapper>
      <Outlet />
    </AuthBootstrapper>
  );
}

function RoleGate({ roles }: { roles: readonly Role[] }) {
  return <RequireRole allowedRoles={[...roles]} />;
}

const HomePage = lazy(() => import("./routes/home/home"));
const AuthPage = lazy(() => import("./routes/auth/auth"));
const VerifyEmailPendingPage = lazy(
  () => import("./routes/auth/verify-email-pending"),
);
const VerifyEmailConfirmPage = lazy(
  () => import("./routes/auth/verify-email-confirm"),
);
const ForgotPasswordPage = lazy(() => import("./routes/auth/forgot-password"));
const ResetPasswordPage = lazy(() => import("./routes/auth/reset-password"));
const NotFoundPage = lazy(() => import("./routes/not-found"));
const ForbiddenPage = lazy(() => import("./routes/forbidden"));
const JobsPage = lazy(() => import("./routes/jobs/jobs"));
const JobDetailPage = lazy(() => import("./routes/jobs/job-detail"));
const CandidateProfilePage = lazy(() => import("./routes/candidate/profile"));
const CandidateApplicationsPage = lazy(
  () => import("./routes/candidate/applications"),
);
const SettingPage = lazy(() => import("./routes/settings/setting"));
const AccountSettingPage = lazy(
  () => import("./routes/settings/account-setting"),
);
const SecuritySettingPage = lazy(
  () => import("./routes/settings/security-setting"),
);
const NotificationsSettingPage = lazy(
  () => import("./routes/settings/notifications-setting"),
);
const DangerZoneSettingPage = lazy(
  () => import("./routes/settings/danger-zone-setting"),
);
const RecruiterDashboardPage = lazy(
  () => import("./routes/recruiter/dashboard"),
);
const RecruiterMyJobsPage = lazy(() => import("./routes/recruiter/my-jobs"));
const RecruiterCreateJobPage = lazy(
  () => import("./routes/recruiter/create-job"),
);
const AdminDashboardPage = lazy(() => import("./routes/admin/dashboard"));
const AdminUsersPage = lazy(() => import("./routes/admin/users"));
const AdminJobsPage = lazy(() => import("./routes/admin/jobs"));

const CANDIDATE_ROLES = [ROLES.CANDIDATE, ROLES.ADMIN] as const;
const RECRUITER_ROLES = [ROLES.RECRUITER, ROLES.ADMIN] as const;
const ADMIN_ROLES = [ROLES.ADMIN] as const;

/**
 * Route → Layout Level-1:
 * - PublicLayout: landing OnlyGuest (`/`) + job browse công khai (`/jobs`)
 *   Header/footer adaptive theo auth (auth không còn nav Trang chủ / login CTA)
 * - AuthLayout: login/register + auth phụ (không nav chrome)
 * - DashboardLayout: workspace theo role (sidebar + topbar) — không link về landing
 * - MinimalLayout: 403/404 và utility
 */
const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      // ── Public / Guest ──────────────────────────────────────────
      {
        Component: PublicLayout,
        children: [
          {
            Component: OnlyGuest,
            children: [
              {
                path: ROUTES.HOME,
                Component: HomePage,
              },
            ],
          },

          {
            path: ROUTES.JOBS,
            Component: JobsPage,
          },
          {
            path: ROUTES.JOB_DETAIL_WILDCARD,
            Component: JobDetailPage,
          },
        ],
      },

      // ── Auth flow (no chrome) ───────────────────────────────────
      {
        Component: AuthLayout,
        children: [
          {
            Component: OnlyGuest,
            children: [
              {
                path: ROUTES.LOGIN,
                Component: AuthPage,
              },
              {
                path: ROUTES.REGISTER,
                Component: AuthPage,
              },
              {
                path: ROUTES.VERIFY_EMAIL_PENDING,
                Component: VerifyEmailPendingPage,
              },
              {
                path: ROUTES.VERIFY_EMAIL_CONFIRM,
                Component: VerifyEmailConfirmPage,
              },
              {
                path: ROUTES.FORGOT_PASSWORD,
                Component: ForgotPasswordPage,
              },
              {
                path: ROUTES.RESET_PASSWORD,
                Component: ResetPasswordPage,
              },
            ],
          },
        ],
      },

      // ── Authenticated workspace ─────────────────────────────────
      {
        Component: RequireAuth,
        children: [
          {
            Component: DashboardLayout,
            children: [
              {
                element: <RoleGate roles={CANDIDATE_ROLES} />,
                children: [
                  {
                    path: ROUTES.CANDIDATE.PROFILE,
                    Component: CandidateProfilePage,
                  },
                  {
                    path: ROUTES.CANDIDATE.APPLICATIONS,
                    Component: CandidateApplicationsPage,
                  },
                  {
                    path: ROUTES.SETTINGS.ROOT,
                    Component: SettingPage,
                    children: [
                      {
                        index: true,
                        element: (
                          <Navigate to={ROUTES.SETTINGS.ACCOUNT} replace />
                        ),
                      },
                      {
                        path: ROUTES.SETTINGS.ACCOUNT,
                        Component: AccountSettingPage,
                      },
                      {
                        path: ROUTES.SETTINGS.NOTIFICATIONS,
                        Component: NotificationsSettingPage,
                      },
                      {
                        path: ROUTES.SETTINGS.SECURITY,
                        Component: SecuritySettingPage,
                      },
                      {
                        path: ROUTES.SETTINGS.DANGER_ZONE,
                        Component: DangerZoneSettingPage,
                      },
                    ],
                  },
                ],
              },
              {
                element: <RoleGate roles={RECRUITER_ROLES} />,
                children: [
                  {
                    path: ROUTES.RECRUITER.DASHBOARD,
                    Component: RecruiterDashboardPage,
                  },
                  {
                    path: ROUTES.RECRUITER.MY_JOBS,
                    Component: RecruiterMyJobsPage,
                  },
                  {
                    path: ROUTES.RECRUITER.CREATE_JOB,
                    Component: RecruiterCreateJobPage,
                  },
                ],
              },
              {
                element: <RoleGate roles={ADMIN_ROLES} />,
                children: [
                  {
                    path: ROUTES.ADMIN.DASHBOARD,
                    Component: AdminDashboardPage,
                  },
                  {
                    path: ROUTES.ADMIN.USERS,
                    Component: AdminUsersPage,
                  },
                  {
                    path: ROUTES.ADMIN.JOBS,
                    Component: AdminJobsPage,
                  },
                ],
              },
            ],
          },
        ],
      },

      // ── Error / utility (no chrome) ─────────────────────────────
      {
        Component: MinimalLayout,
        children: [
          {
            path: ROUTES.FORBIDDEN,
            Component: ForbiddenPage,
          },
          {
            path: ROUTES.NOT_FOUND,
            Component: NotFoundPage,
          },
          {
            path: "*",
            Component: NotFoundPage,
          },
        ],
      },
    ],
  },
]);

const AppRouter = (): ReactNode => <RouterProvider router={router} />;

export default AppRouter;
