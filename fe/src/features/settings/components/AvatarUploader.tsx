import { Camera, Loader2 } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import { toast } from "sonner";

import { cn } from "@/utils/cn";

const MAX_SIZE_BYTES = 2 * 1024 * 1024; // 2MB
const ACCEPTED_TYPES = { "image/png": [], "image/jpeg": [], "image/webp": [] };

interface AvatarUploaderProps {
  fullName: string;
  avatarUrl?: string | null;
  onUpload: (file: File) => Promise<unknown>;
}

export function AvatarUploader({
  fullName,
  avatarUrl,
  onUpload,
}: AvatarUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleDrop = useCallback(
    async (accepted: File[], rejected: FileRejection[]) => {
      if (rejected.length > 0) {
        const reason = rejected[0].errors[0]?.code;
        toast.error(
          reason === "file-too-large"
            ? "Ảnh vượt quá 2MB, vui lòng chọn ảnh nhỏ hơn"
            : "Định dạng ảnh không hỗ trợ (chỉ nhận PNG, JPG, WEBP)",
        );
        return;
      }

      const file = accepted[0];
      if (!file) return;

      setPreviewUrl(URL.createObjectURL(file));
      setIsUploading(true);

      try {
        await onUpload(file);
        toast.success("Cập nhật ảnh đại diện thành công");
      } catch {
        toast.error("Tải ảnh lên thất bại, vui lòng thử lại");
        setPreviewUrl(null);
      } finally {
        setIsUploading(false);
      }
    },
    [onUpload],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleDrop,
    accept: ACCEPTED_TYPES,
    maxSize: MAX_SIZE_BYTES,
    multiple: false,
  });

  const displayUrl = previewUrl ?? avatarUrl;
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <div className="flex items-center gap-4">
      <div
        {...getRootProps()}
        className={cn(
          "group relative size-20 shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-dashed transition-colors focus-within:ring-2 focus-within:ring-border-focus focus-within:ring-offset-2",
          // Trước dùng border-brand-500/bg raw scale — đổi sang token ngữ
          // nghĩa (border-border-focus / bg-primary-subtle) để nhất quán
          // với trạng thái "đang kéo file vào" ở CvUploadCard.
          isDragActive
            ? "border-border-focus bg-primary-subtle"
            : "border-border-strong",
        )}
      >
        <input {...getInputProps()} aria-label="Tải lên ảnh đại diện" />

        {displayUrl ? (
          <img
            src={displayUrl}
            alt={`Ảnh đại diện của ${fullName}`}
            className="size-full object-cover"
          />
        ) : (
          // Gradient thương hiệu — cùng cặp giá trị OKLCH với ProfileHeader
          // (bg-[linear-gradient(135deg,oklch(...),oklch(...))]) thay vì
          // from-brand-500 to-match-500 (token scale cũ). Về lâu dài nên
          // promote thành 1 utility duy nhất, vd. `.bg-gradient-brand`
          // trong globals.css, để không phải lặp lại chuỗi oklch ở 2 nơi.
          <div className="flex size-full items-center justify-center bg-[linear-gradient(135deg,oklch(0.590_0.195_235),oklch(0.680_0.170_162))] text-lg font-semibold text-white">
            {initials || <Camera className="size-6" aria-hidden="true" />}
          </div>
        )}

        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100",
            isUploading && "opacity-100",
          )}
        >
          {isUploading ? (
            <Loader2
              className="size-5 animate-spin text-white"
              aria-hidden="true"
            />
          ) : (
            <Camera className="size-5 text-white" aria-hidden="true" />
          )}
        </div>
      </div>

      <div className="text-sm text-text-tertiary">
        <p>PNG, JPG hoặc WEBP. Tối đa 2MB.</p>
        <p>Nhấn hoặc kéo thả ảnh vào khung để thay đổi.</p>
      </div>
    </div>
  );
}
