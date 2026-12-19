import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ButtonVariant = 'glow' | 'shiny' | 'text';
export type ButtonGlow = 'cyan' | 'green';
export type ButtonSize = 'md' | 'sm';

interface SharedButtonProps {
  variant?: ButtonVariant;
  glow?: ButtonGlow;
  size?: ButtonSize;
  arrow?: boolean;
  fullWidth?: boolean;
  paused?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}

type AnchorButtonProps = SharedButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedButtonProps> & {
    href: string;
    to?: never;
  };

type RouterLinkButtonProps = SharedButtonProps &
  Omit<LinkProps, keyof SharedButtonProps> & {
    to: LinkProps['to'];
    href?: never;
  };

type NativeButtonProps = SharedButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedButtonProps> & {
    href?: never;
    to?: never;
  };

export type ButtonProps = AnchorButtonProps | RouterLinkButtonProps | NativeButtonProps;

function joinClasses(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

const ArrowIcon: React.FC = () => (
  <svg
    className="ui-btn__arrow"
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3.25 8h9.5m0 0L8.5 3.75M12.75 8L8.5 12.25"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant = 'glow',
      glow = 'cyan',
      size = 'md',
      arrow = false,
      fullWidth = false,
      paused = false,
      disabled = false,
      className,
      children,
      ...rest
    } = props;

    const classes = joinClasses(
      'ui-btn',
      `ui-btn--${variant}`,
      variant === 'glow' && glow === 'green' && 'ui-btn--green',
      size === 'sm' && 'ui-btn--sm',
      fullWidth && 'ui-btn--full',
      paused && 'is-paused',
      className
    );

    const content = (
      <>
        {variant === 'glow' && <span className="ui-btn__top-line" aria-hidden="true" />}
        <span className="ui-btn__content">
          {children}
          {arrow && <ArrowIcon />}
        </span>
      </>
    );

    if ('href' in rest && typeof rest.href === 'string') {
      const { href, onClick, tabIndex, ...anchorRest } = rest as Omit<
        AnchorButtonProps,
        keyof SharedButtonProps
      >;
      const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
        if (disabled) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClick?.(event);
      };
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={disabled ? undefined : href}
          className={classes}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : tabIndex}
          onClick={handleClick}
          {...anchorRest}
        >
          {content}
        </a>
      );
    }

    if ('to' in rest && rest.to !== undefined) {
      const { to, onClick, tabIndex, ...linkRest } = rest as Omit<
        RouterLinkButtonProps,
        keyof SharedButtonProps
      >;
      const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
        if (disabled) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClick?.(event);
      };
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          to={to}
          className={classes}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : tabIndex}
          onClick={handleClick}
          {...linkRest}
        >
          {content}
        </Link>
      );
    }

    const { type = 'button', ...buttonRest } = rest as Omit<
      NativeButtonProps,
      keyof SharedButtonProps
    >;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={classes}
        disabled={disabled}
        {...buttonRest}
      >
        {content}
      </button>
    );
  }
);

export default Button;
