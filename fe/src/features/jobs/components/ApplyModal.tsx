// src/features/jobs/components/ApplyModal.tsx
import { Button, Dialog } from "@/components";
import { useState } from "react";
import { useApplyJob } from "../hooks/useApplyJob";
import type { Job } from "../types/job.types";

interface ApplyModalProps {
  job: Job;
  open: boolean;
  onClose: () => void;
}

const MAX_COVER_LETTER_LENGTH = 1000;

export function ApplyModal({ job, open, onClose }: ApplyModalProps) {
  const [coverLetter, setCoverLetter] = useState("");
  const { mutate, isPending } = useApplyJob();

  const handleApply = () => {
    mutate(
      { jobId: job.id, coverLetter: coverLetter.trim() || undefined },
      {
        onSuccess: () => {
          onClose();
          setCoverLetter("");
        },
      },
    );
  };

  return (
    <Dialog open={open} onClose={onClose} title={`Ứng tuyển: ${job.title}`}>
      <div className="space-y-4">
        <div className="flex items-center gap-3 rounded-xl bg-surface-muted p-3">
          <img
            src={job.company.logo}
            alt={job.company.name}
            className="h-10 w-10 rounded-lg object-cover"
          />
          <div>
            <p className="font-medium text-text-primary">{job.company.name}</p>
            <p className="text-sm text-text-tertiary">
              {job.location.city} · {job.location.workplace}
            </p>
          </div>
        </div>

        <div>
          <label
            htmlFor="cover-letter"
            className="mb-1.5 block text-sm font-medium text-text-secondary"
          >
            Thư giới thiệu{" "}
            <span className="font-normal text-text-disabled">
              (không bắt buộc)
            </span>
          </label>
          <textarea
            id="cover-letter"
            value={coverLetter}
            onChange={(e) =>
              setCoverLetter(e.target.value.slice(0, MAX_COVER_LETTER_LENGTH))
            }
            rows={5}
            placeholder="Giới thiệu ngắn gọn về bản thân và lý do bạn phù hợp với vị trí này..."
            className="w-full resize-none rounded-xl border border-border-default bg-surface p-3 text-sm text-text-primary outline-none placeholder:text-text-disabled focus:border-primary focus:ring-2 focus:ring-primary-subtle"
          />
          <p className="mt-1 text-right text-xs text-text-disabled">
            {coverLetter.length}/{MAX_COVER_LETTER_LENGTH}
          </p>
        </div>

        <div className="flex gap-3 pt-1">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={isPending}
          >
            Huỷ
          </Button>
          <Button
            className="flex-1"
            onClick={handleApply}
            isLoading={isPending}
          >
            Xác nhận ứng tuyển
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
