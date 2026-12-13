import { cn } from '../../lib/cn'

export type Variant = 'solid' | 'outline' | 'ghost' | 'cream' | 'creamOutline'
export type Size = 'sm' | 'md' | 'lg'

const base =
  'group relative inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap ' +
  'transition-[transform,background-color,color,box-shadow,border-color] duration-300 ease-editorial ' +
  'active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2'

const variants: Record<Variant, string> = {
  solid:
    'bg-ink text-cream shadow-[0_1px_2px_rgba(17,17,17,0.18)] hover:-translate-y-0.5 hover:bg-[#26241F] hover:shadow-[0_10px_24px_-12px_rgba(17,17,17,0.55)]',
  outline:
    'border border-line bg-white text-ink hover:-translate-y-0.5 hover:border-[#CFC8B8] hover:bg-cream-50',
  ghost: 'text-ink-muted hover:bg-ink/[0.05] hover:text-ink',
  cream:
    'bg-cream text-ink shadow-[0_1px_2px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 hover:bg-white',
  creamOutline:
    'border border-white/25 bg-transparent text-cream hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/[0.06]',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-5 text-[13.5px]',
  lg: 'h-[52px] px-6 text-[14.5px]',
}

export function buttonStyles(
  variant: Variant = 'solid',
  size: Size = 'md',
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className)
}
