/**
 * Reusable button component with consistent styling
 */

import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'icon';
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  ariaLabel,
  className = '',
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 rounded-[14px] font-medium transition duration-150 disabled:cursor-not-allowed disabled:opacity-50';

  const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'w-full bg-(--accent) px-7 py-[18px] text-base text-(--accent-text) shadow-(--shadow-md) active:scale-[0.98] active:opacity-90',
    secondary:
      'border border-(--border) bg-(--bg-card) px-4 py-4 text-[15px] text-(--text-primary) active:scale-[0.98] active:bg-(--bg-muted)',
    icon: 'h-9 w-9 rounded-full border border-(--border) bg-(--bg-muted) p-0 text-(--text-secondary) active:bg-(--danger-bg) active:text-(--danger)',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
