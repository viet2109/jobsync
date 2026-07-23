/**
 * Generic API response wrapper
 */
export interface ApiResponse<T> {
  success: boolean;
  status: number;
  data: T;
  message?: string;
  timestamp: Timestamp;
  path: string;
}

/**
 * API error structure
 */
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

/**
 * Pagination wrapper
 */
export interface Pagination<T> {
  content: T[];
  page: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
}

/**
 * Generic ID type
 */
export type ID = string;

/**
 * ISO timestamp string
 */
export type Timestamp = string;
