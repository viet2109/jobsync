import { Button, Dialog } from "@/components/ui";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// react-pdf cần 1 worker script riêng để parse PDF ngoài main thread.
//
// LƯU Ý: react-pdf ^9 dùng pdfjs-dist v4.x — từ bản này file worker đã đổi
// đuôi từ `pdf.worker.min.js` sang `pdf.worker.min.mjs`. Nếu vẫn trỏ CDN với
// đuôi `.js` như dòng cũ, request sẽ 404 và preview luôn rơi vào `loadError`
// (fallback "Mở CV trong tab mới") dù file PDF hoàn toàn hợp lệ — đây là
// nguyên nhân phổ biến khiến tính năng xem trước CV "im lặng" không hoạt
// động. Cách chắc chắn nhất là bundle worker cục bộ qua Vite thay vì phụ
// thuộc CDN ngoài (tránh version mismatch + tránh phụ thuộc uptime CDN):
//
//   import pdfWorkerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
//   pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;
//
// Yêu cầu thêm `pdfjs-dist` làm dependency trực tiếp trong package.json,
// cùng version với bản mà `react-pdf` đang resolve, để import `?url` này
// trỏ đúng file lúc build. Nếu muốn tạm giữ CDN, ít nhất phải đổi đuôi:
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface CvPreviewModalProps {
  open: boolean;
  cvUrl: string;
  onClose: () => void;
}

export function CvPreviewModal({ open, cvUrl, onClose }: CvPreviewModalProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loadError, setLoadError] = useState<Error | null>(null);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Xem trước CV"
      size="lg"
      className="max-h-[90vh]"
      bodyClassName="flex min-h-0 flex-1 flex-col overflow-hidden p-0"
    >
      <div className="min-h-0 flex-1 overflow-auto bg-surface-muted p-4">
        {loadError ? (
          <div className="flex h-full min-h-64 flex-col items-center justify-center gap-2 text-center text-sm text-text-secondary">
            <p>Không xem trước được file này.</p>
            <a
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="text-text-link hover:text-text-link-hover"
            >
              Mở CV trong tab mới
            </a>
          </div>
        ) : (
          <Document
            file={cvUrl}
            onLoadSuccess={({ numPages: total }) => {
              setNumPages(total);
              setLoadError(null);
              setPageNumber(1);
            }}
            onLoadError={(error) => setLoadError(error)}
            loading={
              <div className="flex h-64 items-center justify-center">
                <Loader2
                  className="size-6 animate-spin text-primary"
                  aria-hidden="true"
                />
              </div>
            }
            className="flex justify-center"
          >
            <Page pageNumber={pageNumber} width={520} />
          </Document>
        )}
      </div>

      {numPages !== null && numPages > 1 ? (
        <div className="flex shrink-0 items-center justify-center gap-4 border-t border-border-default px-5 py-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setPageNumber((page) => Math.max(1, page - 1))}
            disabled={pageNumber <= 1}
            leftIcon={<ChevronLeft className="size-4" aria-hidden="true" />}
          >
            Trang trước
          </Button>
          <span className="text-sm text-text-secondary">
            Trang {pageNumber}/{numPages}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() =>
              setPageNumber((page) => Math.min(numPages, page + 1))
            }
            disabled={pageNumber >= numPages}
            leftIcon={<ChevronRight className="size-4" aria-hidden="true" />}
          >
            Trang sau
          </Button>
        </div>
      ) : null}
    </Dialog>
  );
}
