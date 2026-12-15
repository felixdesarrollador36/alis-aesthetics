import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'gold' | 'outline' | 'ghost'

const styles: Record<Variant, string> = {
  gold: 'gold-gradient text-espresso shadow-lg shadow-gold/20',
  outline: 'border border-gold/50 text-espresso hover:bg-cream',
  ghost: 'text-espresso hover:bg-cream/80',
}

export function Button({
  variant = 'gold',
  className = '',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button
      className={`btn-shimmer rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition hover:scale-[1.02] active:scale-[0.98] ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}