import { type ComponentProps, forwardRef } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

const button = tv({
  base: 'flex items-center justify-center gap-2 rounded-lg font-medium text-sm tracking-tight outline-none ring-offset-2 ring-offset-black focus-visible:ring-2',

  variants: {
    variant: {
      primary:
        'bg-violet-500 text-violet-50 ring-violet-500 hover:bg-violet-600',
      secondary: 'bg-zinc-900 text-zinc-400 ring-zinc-900 hover:bg-zinc-800',
    },

    size: {
      default: 'px-4 py-2.5',
      sm: 'px-3 py-1.5',
    },
  },

  defaultVariants: {
    variant: 'primary',
    size: 'default',
  },
});

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof button>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        {...props}
        className={button({ variant, size, className })}
        ref={ref}
      />
    );
  }
);

Button.displayName = 'Button';
