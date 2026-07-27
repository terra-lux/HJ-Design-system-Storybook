import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'solid' | 'text';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Maps to the Figma component sets `solid-button` / `text-button`.
   */
  variant?: ButtonVariant;
  children: ReactNode;
}

/**
 * HJ Button.
 *
 * Note the design→code translation: in Figma the button has four `status`
 * variants (default / hovered / pressed / disabled). In code, only two of
 * those are a real API — `default` is the base and `disabled` is a prop.
 * `hovered` and `pressed` are interaction states the browser handles via the
 * `:hover` and `:active` pseudo-classes (see Button.css). Same tokens, but the
 * runtime, not the developer, decides when they apply.
 */
export function Button({ variant = 'solid', children, className = '', ...rest }: ButtonProps) {
  return (
    <button className={['hj-btn', `hj-btn--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </button>
  );
}

export default Button;
