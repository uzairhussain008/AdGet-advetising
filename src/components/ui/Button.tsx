import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ButtonVariant = 'shiny' | 'cta' | 'text';
export type ButtonTone = 'cyan' | 'green';
export type ButtonSize = 'md' | 'sm';

interface SharedButtonProps {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  icon?: React.ReactNode;
  arrow?: boolean;
  fullWidth?: boolean;
  running?: boolean;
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
    className="btn-arrow"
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
      variant = 'shiny',
      tone = 'cyan',
      size = 'md',
      icon,
      arrow,
      fullWidth = false,
      running = false,
      paused = false,
      disabled = false,
      className,
      children,
      ...rest
    } = props;

    const showArrow = arrow ?? variant === 'cta';
    const isContinuous = variant === 'cta' || (variant === 'shiny' && running);
    const innerRef = React.useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
    const [isInView, setIsInView] = React.useState(false);

    const setRefs = React.useCallback(
      (node: HTMLButtonElement | HTMLAnchorElement | null) => {
        innerRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLButtonElement | HTMLAnchorElement | null>).current =
            node;
        }
      },
      [ref]
    );

    React.useEffect(() => {
      if (!isContinuous || disabled || paused) {
        setIsInView(false);
        return;
      }
      const el = innerRef.current;
      if (!el || typeof IntersectionObserver === 'undefined') {
        setIsInView(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsInView(entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [isContinuous, disabled, paused]);

    const classes = joinClasses(
      variant === 'shiny' && 'btn-shiny',
      variant === 'shiny' && `tone-${tone}`,
      variant === 'shiny' && running && 'is-running',
      variant === 'cta' && 'btn-cta',
      isContinuous && isInView && 'is-visible',
      variant === 'text' && 'btn-text',
      size === 'sm' && 'btn-sm',
      fullWidth && 'btn-full',
      paused && 'is-paused',
      className
    );

    const content = (
      <span>
        {icon}
        {children}
        {showArrow && <ArrowIcon />}
      </span>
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
          ref={setRefs as React.Ref<HTMLAnchorElement>}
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
          ref={setRefs as React.Ref<HTMLAnchorElement>}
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
        ref={setRefs as React.Ref<HTMLButtonElement>}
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
