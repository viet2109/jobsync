// src/features/jobs/components/JobCard.tsx
import { Card } from "@/components";
import { ROUTES } from "@/config/routes";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  Clock,
  Eye,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  EMPLOYMENT_TYPE_LABELS,
  WORKPLACE_LABELS,
} from "../constants/job.constants";
import type { Job } from "../types/job.types";
import {
  formatDeadline,
  formatPostedAt,
  formatSalary,
} from "../utils/job-format";
import { MatchScoreBadge } from "./MatchScoreBadge";
import { SaveJobButton } from "./SaveJobButton";

/** Export ra để JobListPage tái sử dụng cho container stagger animation */
export const jobCardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: Math.min(i, 8) * 0.05,
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

interface JobCardProps {
  job: Job;
  index?: number;
}

export function JobCard({ job, index = 0 }: JobCardProps) {
  const deadline = formatDeadline(job.deadline);
  const visibleSkills = job.skills.slice(0, 4);
  const extraSkillsCount = job.skills.length - visibleSkills.length;

  return (
    <motion.div
      custom={index}
      variants={jobCardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      <Card
        className={`relative overflow-hidden p-5 transition-shadow hover:shadow-lg ${
          job.featured ? "ring-1 ring-primary-muted" : ""
        }`}
      >
        {job.featured && (
          <span
            className="absolute inset-x-0 top-0 h-1"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.590 0.195 235), oklch(0.680 0.170 162))",
            }}
          />
        )}

        <div className="flex items-start justify-between gap-3">
          <Link
            to={ROUTES.JOB_DETAIL(job.id)}
            className="flex min-w-0 flex-1 items-start gap-3"
          >
            <img
              src={job.company.logo}
              alt={job.company.name}
              className="h-12 w-12 shrink-0 rounded-xl border border-border-subtle object-cover"
              loading="lazy"
            />
            <div className="min-w-0">
              <h3 className="truncate text-lg font-semibold tracking-tight text-text-primary">
                {job.title}
              </h3>
              <div className="mt-0.5 flex items-center gap-1.5 text-sm text-text-tertiary">
                <span className="truncate">{job.company.name}</span>
                {job.company.verified && (
                  <BadgeCheck size={14} className="shrink-0 text-primary" />
                )}
                <span className="flex shrink-0 items-center gap-0.5 text-text-tertiary">
                  <Star size={12} className="fill-warning text-warning" />
                  {job.company.rating}
                </span>
              </div>
            </div>
          </Link>

          <div className="flex shrink-0 flex-col items-end gap-2">
            <MatchScoreBadge score={job.match.score} size="sm" />
            <SaveJobButton jobId={job.id} saved={job.saved} size="sm" />
          </div>
        </div>

        {job.applied && (
          <div className="mt-3 flex items-center gap-1.5 rounded-lg bg-accent-subtle px-3 py-1.5 text-xs font-medium text-accent-on-subtle">
            <CheckCircle2 size={14} />
            Bạn đã ứng tuyển vào vị trí này
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-text-tertiary">
          <span className="flex items-center gap-1">
            <MapPin size={14} />
            {job.location.city}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase size={14} />
            {WORKPLACE_LABELS[job.location.workplace]} ·{" "}
            {EMPLOYMENT_TYPE_LABELS[job.employmentType]}
          </span>
          <span
            className={`flex items-center gap-1 ${deadline.urgent ? "font-medium text-error" : ""}`}
          >
            <Clock size={14} />
            {deadline.label}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {visibleSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-primary-subtle px-2.5 py-1 text-xs font-medium text-primary-on-subtle"
            >
              {skill}
            </span>
          ))}
          {extraSkillsCount > 0 && (
            <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-text-tertiary">
              +{extraSkillsCount}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3">
          <span className="text-sm font-semibold text-text-primary">
            {formatSalary(job.salary)}
          </span>
          <div className="flex items-center gap-3 text-xs text-text-tertiary">
            <span className="flex items-center gap-1">
              <Eye size={13} />
              {job.statistics.views}
            </span>
            <span className="flex items-center gap-1">
              <Users size={13} />
              {job.statistics.applications}
            </span>
            <span>{formatPostedAt(job.postedAt)}</span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
