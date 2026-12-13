export type ClassValue = string | number | null | undefined | false

/** Tiny class combiner — avoids an extra dependency for a single-page build. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ')
}
