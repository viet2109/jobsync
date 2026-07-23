import { Button, Card, CardContent, Input, Label } from "@/components/ui";
import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useDeleteAccount } from "../hooks/useAccountSettings";

const CONFIRM_WORD = "XOA";

interface DangerZoneCardProps {
  onAccountDeleted: () => void;
}

/**
 * Có route riêng (/settings/danger-zone) thay vì nhét chung 1 section với
 * đổi mật khẩu/notification như trước — thao tác huỷ tài khoản là
 * destructive action, tách hẳn ra để người dùng phải chủ động điều hướng
 * tới đây mới thấy, giảm khả năng bấm nhầm.
 */
export function DangerZoneCard({ onAccountDeleted }: DangerZoneCardProps) {
  const deleteAccount = useDeleteAccount();
  const [confirmText, setConfirmText] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const canConfirm = confirmText.trim().toUpperCase() === CONFIRM_WORD;

  const handleDelete = () => {
    if (!canConfirm) return;
    deleteAccount.mutate(undefined, { onSuccess: onAccountDeleted });
  };

  return (
    <Card className="rounded-2xl border-error/30 bg-error-subtle shadow-none">
      <CardContent className="p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="size-5 shrink-0 text-error"
            aria-hidden="true"
          />
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-text-primary">
              Xoá tài khoản
            </h3>
            <p className="mt-1 text-sm text-text-secondary">
              Toàn bộ hồ sơ, CV và lịch sử ứng tuyển sẽ bị xoá. Hành động này
              không thể hoàn tác.
            </p>

            {!isExpanded ? (
              <Button
                type="button"
                // "outline" không tồn tại — dùng "subtle" (tint nhẹ theo
                // màu) để giữ đúng ý đồ ban đầu: cảnh báo nhưng chưa phải
                // bước xác nhận cuối.
                variant="subtle"
                size="sm"
                onClick={() => setIsExpanded(true)}
                className="mt-3 text-error hover:bg-error hover:text-on-error"
              >
                Xoá tài khoản
              </Button>
            ) : (
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Label
                  htmlFor="confirmDelete"
                  className="text-sm font-normal text-text-secondary"
                >
                  Gõ{" "}
                  <span className="font-semibold text-text-primary">
                    {CONFIRM_WORD}
                  </span>{" "}
                  để xác nhận:
                </Label>
                <Input
                  id="confirmDelete"
                  type="text"
                  value={confirmText}
                  onChange={(event) => setConfirmText(event.target.value)}
                  className="h-9 w-32 border-error/40 focus:border-error focus:ring-error/20"
                />
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={handleDelete}
                    disabled={!canConfirm || deleteAccount.isPending}
                    isLoading={deleteAccount.isPending}
                  >
                    Xác nhận xoá vĩnh viễn
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setIsExpanded(false);
                      setConfirmText("");
                    }}
                  >
                    Huỷ
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}