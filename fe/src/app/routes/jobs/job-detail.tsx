// src/features/jobs/pages/JobDetailPage.tsx
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Eye,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  TriangleAlert,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Button, Card } from "@/components";
import { ROUTES } from "@/config/routes";
import {
  ApplyModal,
  EmptyState,
  EMPLOYMENT_TYPE_LABELS,
  EXPERIENCE_LEVEL_LABELS,
  formatDeadline,
  formatPostedAt,
  formatSalary,
  JobDetailSkeleton,
  MatchScoreBadge,
  SaveJobButton,
  useJob,
  WORKPLACE_LABELS,
} from "@/features/jobs";
import { getErrorMessage } from "@/lib/api/error";

export default function JobDetailRoute() {
  const { idOrSlug } = useParams<{ idOrSlug: string }>();
  const navigate = useNavigate();
  const { data: job, isLoading, isError, error } = useJob(idOrSlug);
  const [isApplyOpen, setApplyOpen] = useState(false);

  if (isLoading) return <JobDetailSkeleton />;

  if (isError || !job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          variant="error"
          title="Không tìm thấy tin tuyển dụng"
          description={isError ? getErrorMessage(error) : undefined}
          actionLabel="Quay lại danh sách việc làm"
          onAction={() => navigate(ROUTES.JOBS)}
        />
      </div>
    );
  }

  const deadline = formatDeadline(job.deadline);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-12">
      <button
        onClick={() => navigate(ROUTES.JOBS)}
        className="mb-5 flex items-center gap-1.5 text-sm font-medium text-text-tertiary hover:text-primary"
      >
        <ArrowLeft size={16} />
        Quay lại danh sách việc làm
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <img
                    src={job.company.logo}
                    alt={job.company.name}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-border-subtle object-cover"
                  />
                  <div>
                    <h1 className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                      {job.title}
                    </h1>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-text-tertiary">
                      <span>{job.company.name}</span>
                      {job.company.verified && (
                        <BadgeCheck size={14} className="text-primary" />
                      )}
                      <span className="flex items-center gap-0.5">
                        <Star size={12} className="fill-warning text-warning" />
                        {job.company.rating}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-text-tertiary">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {job.location.city}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase size={14} />
                        {WORKPLACE_LABELS[job.location.workplace]} ·{" "}
                        {EMPLOYMENT_TYPE_LABELS[job.employmentType]}
                      </span>
                      <span className="flex items-center gap-1">
                        {EXPERIENCE_LEVEL_LABELS[job.experienceLevel]} ·{" "}
                        {job.experienceYears}+ năm
                      </span>
                    </div>
                  </div>
                </div>
                <MatchScoreBadge score={job.match.score} size="lg" showLabel />
              </div>

              <div
                className={`mt-4 flex items-center gap-1.5 text-sm ${deadline.urgent ? "font-medium text-error" : "text-text-tertiary"}`}
              >
                <Clock size={14} />
                {deadline.label}
                <span className="text-text-disabled">·</span>
                Đăng {formatPostedAt(job.postedAt)}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-primary-subtle px-2.5 py-1 text-xs font-medium text-primary-on-subtle"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            <Card className="space-y-3 p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-text-primary">
                <Sparkles size={18} className="text-accent" />
                Vì sao bạn phù hợp với vị trí này
              </h2>
              {job.match.strengths.length > 0 && (
                <ul className="space-y-1.5">
                  {job.match.strengths.map((strength) => (
                    <li
                      key={strength}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      {strength}
                    </li>
                  ))}
                </ul>
              )}
              {job.match.missingSkills.length > 0 && (
                <div className="rounded-xl bg-warning-subtle p-3">
                  <p className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-warning">
                    <TriangleAlert size={14} />
                    Kỹ năng nên bổ sung
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {job.match.missingSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-text-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>

          <JobSection title="Mô tả công việc" delay={0.1}>
            <p className="whitespace-pre-line text-sm leading-relaxed text-text-secondary">
              {job.description}
            </p>
          </JobSection>
          <JobSection title="Trách nhiệm công việc" delay={0.15}>
            <BulletList items={job.responsibilities} />
          </JobSection>
          <JobSection title="Yêu cầu ứng viên" delay={0.2}>
            <BulletList items={job.requirements} />
          </JobSection>
          {job.niceToHave.length > 0 && (
            <JobSection title="Ưu tiên (không bắt buộc)" delay={0.25}>
              <BulletList items={job.niceToHave} />
            </JobSection>
          )}
          <JobSection title="Quyền lợi" delay={0.3}>
            <div className="flex flex-wrap gap-2">
              {job.benefits.map((benefit) => (
                <span
                  key={benefit}
                  className="rounded-full bg-surface-muted px-3 py-1.5 text-xs font-medium text-text-secondary"
                >
                  {benefit}
                </span>
              ))}
            </div>
          </JobSection>
        </div>

        <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <Card className="space-y-4 p-5">
            <div className="text-2xl font-bold text-text-primary">
              {formatSalary(job.salary)}
            </div>
            <div className="hidden gap-2 lg:flex">
              <Button
                className="flex-1"
                disabled={job.applied}
                onClick={() => setApplyOpen(true)}
              >
                {job.applied ? "Đã ứng tuyển" : "Ứng tuyển ngay"}
              </Button>
              <SaveJobButton jobId={job.id} saved={job.saved} />
            </div>
            {job.applied && (
              <p className="flex items-center gap-1.5 text-sm text-accent">
                <CheckCircle2 size={14} />
                Hồ sơ của bạn đã được gửi đi
              </p>
            )}
            <div className="space-y-2 border-t border-border-subtle pt-4 text-sm text-text-tertiary">
              <p className="flex items-center gap-2">
                <Eye size={14} />
                {job.statistics.views} lượt xem
              </p>
              <p className="flex items-center gap-2">
                <Users size={14} />
                {job.statistics.applications} người đã ứng tuyển
              </p>
            </div>
          </Card>

          <Card className="space-y-3 p-5">
            <h3 className="flex items-center gap-2 font-semibold text-text-primary">
              <Building2 size={16} />
              Về công ty
            </h3>
            <div className="flex items-center gap-3">
              <img
                src={job.company.logo}
                alt={job.company.name}
                className="h-11 w-11 rounded-xl border border-border-subtle object-cover"
              />
              <div>
                <p className="flex items-center gap-1 font-medium text-text-primary">
                  {job.company.name}
                  {job.company.verified && (
                    <ShieldCheck size={14} className="text-primary" />
                  )}
                </p>
                <p className="text-xs text-text-tertiary">
                  {job.company.industry}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm text-text-tertiary">
              <span>Quy mô: {job.company.size} nhân viên</span>
              <span className="flex items-center gap-0.5">
                <Star size={12} className="fill-warning text-warning" />
                {job.company.rating}
              </span>
            </div>
          </Card>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-border-default bg-surface/95 p-4 backdrop-blur lg:hidden">
        <SaveJobButton jobId={job.id} saved={job.saved} />
        <Button
          className="flex-1"
          disabled={job.applied}
          onClick={() => setApplyOpen(true)}
        >
          {job.applied ? "Đã ứng tuyển" : "Ứng tuyển ngay"}
        </Button>
      </div>

      <ApplyModal
        job={job}
        open={isApplyOpen}
        onClose={() => setApplyOpen(false)}
      />
    </div>
  );
}

function JobSection({
  title,
  delay = 0,
  children,
}: {
  title: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className="space-y-2.5 p-6">
        <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
        {children}
      </Card>
    </motion.div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2 text-sm text-text-secondary"
        >
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-text-disabled" />
          {item}
        </li>
      ))}
    </ul>
  );
}
