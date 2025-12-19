import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, hint, leftIcon, rightIcon, id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="block text-sm font-medium text-brand-text mb-1.5"
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted">
                            {leftIcon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        id={inputId}
                        className={cn(
                            'w-full px-3 py-2 text-sm border rounded-md bg-white text-brand-text',
                            'placeholder:text-brand-muted',
                            'focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent',
                            'transition-all duration-200',
                            'disabled:bg-gray-50 disabled:cursor-not-allowed',
                            error
                                ? 'border-status-lost focus:ring-status-lost'
                                : 'border-brand-border',
                            leftIcon && 'pl-10',
                            rightIcon && 'pr-10',
                            className
                        )}
                        {...props}
                    />
                    {rightIcon && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted">
                            {rightIcon}
                        </div>
                    )}
                </div>
                {error && (
                    <p className="mt-1 text-xs text-status-lost">{error}</p>
                )}
                {hint && !error && (
                    <p className="mt-1 text-xs text-brand-muted">{hint}</p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';
