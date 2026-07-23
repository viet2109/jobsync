// src/features/jobs/api/mock/mock.utils.ts

/**
 * Giả lập độ trễ mạng thật (300–800ms random) để UI loading/skeleton
 * hoạt động đúng như khi gọi backend thật, tránh việc dev quen với
 * response tức thời rồi lên production bị "giật" vì quên xử lý loading state.
 */
export function mockDelay(min = 300, max = 800): Promise<void> {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Lỗi giả lập theo đúng format Error Envelope trong API contract:
 * { success: false, error: { code, message } }
 * Nhờ vậy chỗ gọi (jobsApi.ts) có thể ném lại lỗi có `.response.data.error`
 * y hệt lỗi axios thật → component không cần biết đang chạy mock hay backend thật.
 */
export class MockApiError extends Error {
  code: string;
  details?: Record<string, unknown>;

  constructor(code: string, message: string, details?: Record<string, unknown>) {
    super(message);
    this.name = 'MockApiError';
    this.code = code;
    this.details = details;
  }
}

/** Bật lỗi ngẫu nhiên để test error state UI: VITE_MOCK_ERROR_RATE=0.1 (10%) */
export function maybeThrowRandomError(): void {
  const rate = Number(import.meta.env.VITE_MOCK_ERROR_RATE ?? 0);
  if (rate > 0 && Math.random() < rate) {
    throw new MockApiError('MOCK_RANDOM_ERROR', 'Lỗi mạng giả lập (dùng để test error UI).');
  }
}