import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  FormMessage,
} from "@/components/ui";
import { cn } from "@/utils/cn";
import { formatDistanceToNow } from "date-fns";
import { vi } from "date-fns/locale";
import { motion } from "framer-motion";
import { Eye, FileText, Trash2, UploadCloud } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone, type FileError } from "react-dropzone";
import { useDeleteCv } from "../hooks/useDeleteCv";
import { useUploadCv } from "../hooks/useUploadCv";
import type { CandidateProfile } from "../types/candidate-profile.types";
import { CvPreviewModal } from "./CvPreviewModal";

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB — khớp với MAX_FILE_SIZE trong .env backend

interface CvUploadCardProps {
  profile: CandidateProfile | undefined;
}

export function CvUploadCard({ profile }: CvUploadCardProps) {
  const uploadCv = useUploadCv();
  const deleteCv = useDeleteCv();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file) uploadCv.mutate(file);
    },
    [uploadCv],
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop,
      accept: { "application/pdf": [".pdf"] },
      maxSize: MAX_SIZE_BYTES,
      maxFiles: 1,
      disabled: uploadCv.isPending,
    });

  const rejectionError: FileError | undefined = fileRejections[0]?.errors[0];
  const hasCv = Boolean(profile?.cvFileUrl);
  const isParsed = Boolean(profile?.cvParsedAt);

  const handleConfirmDelete = () => {
    deleteCv.mutate(undefined, {
      onSuccess: () => setIsConfirmingDelete(false),
    });
  };

  const rejectionMessage =
    rejectionError?.code === "file-too-large"
      ? "File vượt quá 5MB"
      : rejectionError?.code === "file-invalid-type"
        ? "Chỉ chấp nhận file PDF"
        : rejectionError?.message;

  return (
    <Card
      id="cv"
      aria-labelledby="cv-heading"
      className="scroll-mt-32 rounded-2xl"
    >
      <CardHeader>
        <h2
          id="cv-heading"
          className="text-lg font-semibold tracking-tight text-text-primary"
        >
          CV
        </h2>
        <CardDescription>
          JobSync sẽ đọc CV để tính match score với từng job — chỉ nhận file
          PDF, tối đa 5MB.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {hasCv && profile && !uploadCv.isPending ? (
          <div className="mb-4 flex flex-col gap-4 rounded-xl border border-border-default bg-surface-muted p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary">
                <FileText className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">
                  {profile.cvFileName ?? "CV.pdf"}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-text-tertiary">
                  {profile.cvUploadedAt ? (
                    <span>
                      Tải lên{" "}
                      {formatDistanceToNow(new Date(profile.cvUploadedAt), {
                        addSuffix: true,
                        locale: vi,
                      })}
                    </span>
                  ) : null}
                  <Badge variant={isParsed ? "accent" : "warning"}>
                    {isParsed ? "Đã phân tích" : "Đang phân tích..."}
                  </Badge>
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setIsPreviewOpen(true)}
                leftIcon={<Eye className="size-4" aria-hidden="true" />}
              >
                Xem
              </Button>
              {isConfirmingDelete ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-text-secondary">
                    Gỡ CV này?
                  </span>
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={handleConfirmDelete}
                    disabled={deleteCv.isPending}
                    isLoading={deleteCv.isPending}
                  >
                    Xác nhận
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsConfirmingDelete(false)}
                  >
                    Huỷ
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  // "outline" không tồn tại trong bộ variant của Button
                  // (chỉ có primary|secondary|ghost|subtle|danger|gradient).
                  // Dùng "subtle" — nền tint nhẹ theo màu, đúng tinh thần
                  // "cảnh báo nhẹ" của 1 nút xoá chưa phải bước xác nhận
                  // cuối cùng, và không kéo tông màu chính (primary) như
                  // "secondary" sẽ khiến 2 nút "Xem"/"Gỡ" trông giống hệt
                  // nhau khi chưa hover.
                  variant="subtle"
                  size="sm"
                  onClick={() => setIsConfirmingDelete(true)}
                  className="text-error hover:bg-error-subtle"
                  leftIcon={<Trash2 className="size-4" aria-hidden="true" />}
                >
                  Gỡ
                </Button>
              )}
            </div>
          </div>
        ) : null}

        <div
          {...getRootProps()}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors",
            isDragActive
              ? "border-border-focus bg-primary-subtle"
              : "border-border-strong hover:bg-surface-hover",
            uploadCv.isPending && "pointer-events-none opacity-70",
          )}
        >
          <input {...getInputProps()} aria-label="Chọn file CV (PDF)" />
          <UploadCloud
            className="size-8 text-text-tertiary"
            aria-hidden="true"
          />

          {uploadCv.isPending ? (
            <div className="w-full max-w-xs">
              <p className="text-sm font-medium text-text-primary">
                Đang tải lên... {uploadCv.progress}%
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  animate={{ width: `${uploadCv.progress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm font-medium text-text-primary">
                {hasCv
                  ? "Kéo thả để thay CV mới"
                  : "Kéo thả file PDF vào đây, hoặc bấm để chọn file"}
              </p>
              <p className="text-xs text-text-tertiary">
                Chỉ nhận .pdf, tối đa 5MB
              </p>
            </>
          )}
        </div>

        {rejectionMessage ? (
          <FormMessage variant="error" role="alert" className="mt-2">
            {rejectionMessage}
          </FormMessage>
        ) : null}

        <CvPreviewModal
          open={isPreviewOpen && Boolean(profile?.cvFileUrl)}
          cvUrl={profile?.cvFileUrl ?? ""}
          onClose={() => setIsPreviewOpen(false)}
        />
      </CardContent>
    </Card>
  );
}
