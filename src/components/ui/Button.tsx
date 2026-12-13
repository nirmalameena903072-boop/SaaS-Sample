import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { buttonStyles } from './buttonStyles'
import type { Size, Variant } from './buttonStyles'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  children: ReactNode
}

export function Button({
  variant = 'solid',
  size = 'md',
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonStyles(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}

type AnchorButtonProps = {
  href: string
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
  external?: boolean
}

export function AnchorButton({
  href,
  variant = 'solid',
  size = 'md',
  className,
  children,
  external = false,
}: AnchorButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      className={buttonStyles(variant, size, className)}
    >
      {children}
    </a>
  )
}
