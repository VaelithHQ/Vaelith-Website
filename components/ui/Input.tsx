import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'w-full border border-hairline bg-transparent px-4 py-3 font-utility text-base text-ink placeholder:text-ink-faint',
          'transition-colors duration-300 focus:border-accent-bright focus:outline-none',
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';
