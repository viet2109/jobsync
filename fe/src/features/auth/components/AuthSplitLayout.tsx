import { cn } from "@/utils/cn";
import { AnimatePresence, motion } from "framer-motion";
import {
  BriefcaseBusiness,
  LogIn,
  ShieldCheck,
  Sparkles,
  Target,
  UserPlus,
  UsersRound,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import AuthExitNav from "./AuthExitNav";

export type AuthMode = "login" | "register";

interface AuthMetric {
  label: string;
  value: string;
}

interface AuthFeature {
  icon: typeof BriefcaseBusiness;
  title: string;
  description: string;
}

interface AuthBrandContent {
  badgeIcon: typeof Sparkles;
  badgeLabel: string;
  title: string;
  description: string;
  features: AuthFeature[];
  metrics: AuthMetric[];
}

interface AuthSplitLayoutProps {
  mode: AuthMode;
  title: string;
  subtitle: string;
  children: ReactNode;
  className?: string;
}

/**
 * Nội dung brand panel theo từng mode — login nhấn vào "quay lại hệ thống
 * đã match sẵn", register nhấn vào "bắt đầu tạo hồ sơ mới".
 */
const brandContentByMode: Record<AuthMode, AuthBrandContent> = {
  login: {
    badgeIcon: LogIn,
    badgeLabel: "Quay lại nơi bạn đã dừng",
    title: "Tìm đúng cơ hội nhanh hơn",
    description:
      "JobSync kết nối ứng viên và nhà tuyển dụng bằng dữ liệu kỹ năng, kinh nghiệm và mức độ phù hợp theo từng vị trí.",
    features: [
      {
        icon: Target,
        title: "Match score theo kỹ năng",
        description:
          "Ưu tiên mức độ phù hợp thực tế giữa CV và từng tin tuyển dụng.",
      },
      {
        icon: Zap,
        title: "Giảm thời gian sàng lọc",
        description:
          "Ứng viên và recruiter đều thấy tín hiệu rõ ràng ngay từ đầu.",
      },
      {
        icon: BriefcaseBusiness,
        title: "Đa dạng ngành nghề",
        description:
          "Tổng hợp tin tuyển dụng được xác thực, từ IT đến vận hành.",
      },
    ],
    metrics: [
      { label: "Hồ sơ phân tích", value: "18k+" },
      { label: "Tin phù hợp", value: "4.8k" },
      { label: "Phản hồi nhanh", value: "72%" },
    ],
  },
  register: {
    badgeIcon: UserPlus,
    badgeLabel: "Bắt đầu hành trình mới",
    title: "Một hồ sơ, nhiều cơ hội phù hợp",
    description:
      "JobSync giúp ứng viên và nhà tuyển dụng gặp nhau bằng dữ liệu rõ ràng, ít nhiễu và dễ theo dõi.",
    features: [
      {
        icon: Sparkles,
        title: "Tạo hồ sơ trong vài phút",
        description:
          "Upload CV, hệ thống tự phân tích kỹ năng và kinh nghiệm ngay.",
      },
      {
        icon: Target,
        title: "Match score cá nhân hoá",
        description:
          "Nhận gợi ý việc làm sát với năng lực thực tế, không tràn lan.",
      },
      {
        icon: Zap,
        title: "Ứng tuyển nhanh, theo dõi dễ",
        description:
          "Một nơi duy nhất để quản lý toàn bộ tiến trình ứng tuyển.",
      },
    ],
    metrics: [
      { label: "Ứng viên mới/tuần", value: "1.2k" },
      { label: "Tin tuyển dụng", value: "3.4k" },
      { label: "Tỉ lệ match tốt", value: "68%" },
    ],
  },
};

const easeOut = [0.16, 1, 0.3, 1] as const;

// Rút ngắn stagger + tổng thời lượng form để khớp nhịp với brand content
// (trước đây form kết thúc animation trễ hơn brand panel khá nhiều: ~0.75s
// so với ~0.32s, khiến 2 cột "xong" lệch nhau rõ rệt).
const formContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.08 },
  },
  exit: {
    opacity: 0,
    transition: { staggerChildren: 0.03, staggerDirection: -1 },
  },
};

const formItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: easeOut },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2, ease: easeOut },
  },
};

const brandContentVariants = {
  enter: { opacity: 0, x: 16 },
  center: { opacity: 1, x: 0, transition: { duration: 0.32, ease: easeOut } },
  exit: { opacity: 0, x: -16, transition: { duration: 0.32, ease: easeOut } },
};

/**
 * layout transition dùng cho 2 cột brand/form khi hoán đổi vị trí.
 * Đây là spring "chậm rãi, có trọng lượng" — panel là khối lớn, không nên
 * bật nảy nhanh như button/card nhỏ.
 */
const panelSwapTransition = {
  type: "spring" as const,
  stiffness: 260,
  damping: 32,
  mass: 0.9,
};

export function AuthSplitLayout({
  mode,
  title,
  subtitle,
  children,
  className,
}: AuthSplitLayoutProps) {
  const brand = brandContentByMode[mode];
  const BadgeIcon = brand.badgeIcon;

  // login: brand bên trái (order 1), form bên phải (order 2)
  // register: brand bên phải (order 2), form bên trái (order 1)
  const isRegister = mode === "register";

  return (
    <section
      className={cn(
        "relative isolate mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-center px-4 py-8 sm:px-6 lg:px-8",
        className,
      )}
    >
      {/* Ambient do layouts/AuthLayout (shell) cung cấp — tránh double glow */}

      <AuthExitNav />

      <motion.div
        className="relative grid w-full overflow-hidden rounded-3xl border border-border-default/80 bg-surface/80 shadow-2xl backdrop-blur-2xl lg:grid-cols-2"
        initial={{ opacity: 0, y: 22, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* ============ BRAND PANEL ============ */}
        {/* hidden lg:flex -> trên mobile panel không hiển thị. Bọc layout
            animation lại bằng điều kiện render (không mount) để tránh
            Framer Motion tính toán layout/animate vô ích khi ẩn. */}
        <motion.aside
          layout
          layoutId="auth-brand-panel"
          transition={panelSwapTransition}
          style={{ order: isRegister ? 2 : 1 }}
          className="relative hidden min-h-170 flex-col overflow-hidden bg-linear-to-br from-brand-700 via-brand-500 to-match-500 p-8 text-white lg:flex xl:p-10"
        >
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage:
                  "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
                backgroundSize: "36px 36px",
                color: "white",
              }}
            />
            <motion.div
              className="absolute -left-10 top-20 size-56 rounded-full bg-white/15 blur-3xl"
              animate={{ x: [0, 24, 0], y: [0, -16, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-10 right-0 size-64 rounded-full bg-match-300/25 blur-3xl"
              animate={{ x: [0, -18, 0], y: [0, 20, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute right-16 top-1/3 size-28 rounded-full border border-white/20"
              animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.6, 0.35] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              variants={brandContentVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="relative flex flex-1 flex-col"
            >
              {/* Vùng 1: Hero — cố định trên cùng */}
              <div className="relative shrink-0">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-sm font-medium text-white shadow-sm ring-1 ring-white/18 backdrop-blur">
                  <BadgeIcon className="size-4" />
                  {brand.badgeLabel}
                </div>

                <h1 className="mt-8 max-w-md text-4xl font-bold tracking-tight text-white xl:text-5xl xl:leading-[1.08]">
                  {brand.title}
                </h1>
                <p className="mt-5 max-w-md text-base leading-7 text-white/82">
                  {brand.description}
                </p>
              </div>

              {/* Vùng 2: Feature cards — flex-1, hấp thụ chênh lệch chiều cao */}
              <div className="relative flex flex-1 flex-col justify-center gap-4 py-8">
                {brand.features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="rounded-2xl border border-white/16 bg-white/10 p-4 shadow-lg backdrop-blur-xl"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                          <Icon className="size-5" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {feature.title}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-white/76">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Vùng 3: Metrics — cố định dưới cùng */}
              <div className="relative shrink-0 grid grid-cols-3 gap-3">
                {brand.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/14 bg-white/10 p-3 backdrop-blur"
                  >
                    <p className="text-lg font-bold tabular-nums text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs leading-4 text-white/72">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.aside>

        {/* ============ FORM PANEL ============ */}
        <motion.div
          layout
          layoutId="auth-form-panel"
          transition={panelSwapTransition}
          style={{ order: isRegister ? 1 : 2 }}
          className="relative flex min-h-155 flex-col justify-center px-4 py-8 sm:px-8 lg:min-h-170 lg:px-10 xl:px-14"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60 lg:hidden"
            aria-hidden="true"
          >
            <div className="absolute -right-8 top-8 size-40 rounded-full bg-primary-subtle blur-3xl" />
            <div className="absolute bottom-10 left-0 size-36 rounded-full bg-accent-subtle blur-3xl" />
          </div>

          {/* AnimatePresence bao ngoài để exit variant của formContainer
              (và của từng formItem con) thực sự chạy khi mode đổi. */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              className="relative mx-auto w-full max-w-md"
              variants={formContainer}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <motion.div className="mb-8" variants={formItem}>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary-subtle px-3 py-1.5 text-sm font-medium text-primary ring-1 ring-primary/10">
                  <UsersRound className="size-4" />
                  Tài khoản JobSync
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-text-secondary sm:text-base">
                  {subtitle}
                </p>
              </motion.div>

              <motion.div variants={formItem}>{children}</motion.div>

              <motion.div
                className="mt-8 flex items-start gap-3 rounded-2xl border border-border-default/80 bg-surface-muted/70 px-4 py-3.5 text-sm text-text-secondary"
                variants={formItem}
              >
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                  <ShieldCheck className="size-4" />
                </span>
                <div>
                  <p className="font-medium text-text-primary">
                    Kết nối bảo mật
                  </p>
                  <p className="mt-0.5 leading-5">
                    Thông tin đăng nhập được bảo vệ qua kết nối an toàn.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}


