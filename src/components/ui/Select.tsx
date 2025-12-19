import { forwardRef, type SelectHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
import { ChevronDown } from 'lucide-react';

interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
    label?: string;
    error?: string;
    hint?: string;
    options: SelectOption[];
    placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, hint, options, placeholder, id, ...props }, ref) => {
        const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={selectId}
                        className="block text-sm font-medium text-brand-text mb-1.5"
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    <select
                        ref={ref}
                        id={selectId}
                        className={cn(
                            'w-full px-3 py-2 text-sm border rounded-md bg-white text-brand-text appearance-none',
                            'focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent',
                            'transition-all duration-200',
                            'disabled:bg-gray-50 disabled:cursor-not-allowed',
                            error
                                ? 'border-status-lost focus:ring-status-lost'
                                : 'border-brand-border',
                            className
                        )}
                        {...props}
                    >
                        {placeholder && (
                            <option value="" disabled>
                                {placeholder}
                            </option>
                        )}
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-muted">
                        <ChevronDown size={16} />
                    </div>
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

Select.displayName = 'Select';
