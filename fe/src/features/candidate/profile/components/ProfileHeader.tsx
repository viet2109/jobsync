import { Button, Card } from "@/components/ui";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { Globe, MapPin, Pencil, type LucideIcon } from "lucide-react";
import type { JSX } from "react/jsx-runtime";
import type { CandidateProfile } from "../types/candidate-profile.types";
import {
  getInitials,
  getProfileCompletionPercent,
} from "../utils/profileCompletion";

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

interface ProfileHeaderProps {
  profile: CandidateProfile | undefined;
  onEditClick: () => void;
}

interface ProfileLink {
  href: string | undefined;
  label: string;
  Icon: LucideIcon | ((props: React.SVGProps<SVGSVGElement>) => JSX.Element);
}

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/**
 * Vòng tròn % hoàn thiện hồ sơ bao quanh avatar — dùng màu theo thang điểm
 * match score đã định nghĩa sẵn (score-low/fair/good/excellent) để nhất quán
 * với ngôn ngữ màu sắc của cả app.
 */
function completionColorVar(percent: number): string {
  if (percent >= 85) return "var(--color-score-excellent)";
  if (percent >= 70) return "var(--color-score-good)";
  if (percent >= 50) return "var(--color-score-fair)";
  return "var(--color-score-low)";
}

export function ProfileHeader({ profile, onEditClick }: ProfileHeaderProps) {
  const completion = getProfileCompletionPercent(profile);
  const dashOffset = RING_CIRCUMFERENCE * (1 - completion / 100);

  const links = (
    [
      { href: profile?.linkedinUrl, label: "LinkedIn", Icon: LinkedinIcon },
      { href: profile?.githubUrl, label: "GitHub", Icon: GithubIcon },
      { href: profile?.portfolioUrl, label: "Portfolio", Icon: Globe },
    ] satisfies ProfileLink[]
  ).filter((link) => link.href);

  return (
    <Card className="flex flex-col gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-5">
        <div className="relative size-24 shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle
              cx="50"
              cy="50"
              r={RING_RADIUS}
              fill="none"
              stroke="var(--color-border-subtle)"
              strokeWidth="6"
            />
            <motion.circle
              cx="50"
              cy="50"
              r={RING_RADIUS}
              fill="none"
              stroke={completionColorVar(completion)}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
              animate={{ strokeDashoffset: dashOffset }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-2 flex items-center justify-center rounded-full bg-[linear-gradient(135deg,oklch(0.590_0.195_235),oklch(0.680_0.170_162))] text-xl font-semibold text-white">
            {getInitials(profile?.fullName)}
          </div>
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border-default bg-surface px-2 py-0.5 text-xs font-medium text-text-secondary shadow-xs">
            {completion}%
          </span>
        </div>

        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold tracking-tight text-text-primary">
            {profile?.fullName || "Chưa đặt tên"}
          </h1>
          <p className="mt-0.5 truncate text-base text-text-secondary">
            {profile?.headline ||
              "Chưa có headline — thêm một dòng mô tả vai trò bạn đang tìm"}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-text-tertiary">
            {profile?.location ? (
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" aria-hidden="true" />
                {profile.location}
              </span>
            ) : null}
            {links.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "inline-flex items-center gap-1 text-text-link transition-colors hover:text-text-link-hover",
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <Button
        type="button"
        variant="secondary"
        onClick={onEditClick}
        className="self-start sm:self-center"
        leftIcon={<Pencil className="size-4" aria-hidden="true" />}
      >
        Chỉnh sửa hồ sơ
      </Button>
    </Card>
  );
}
