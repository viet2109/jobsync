/**
 * Make all properties nullable
 */
export type Nullable<T> = T | null;

/**
 * Make some keys optional
 */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Make some keys required
 */
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/**
 * Async function type
 */
export type AsyncFunction<TArgs extends unknown[] = [], TResult = void> = 
  (...args: TArgs) => Promise<TResult>;

/**
 * Loading state
 */
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}