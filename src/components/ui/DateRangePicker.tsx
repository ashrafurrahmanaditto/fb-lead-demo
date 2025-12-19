import { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

export type DateRange = 'today' | 'yesterday' | 'last7days' | 'last30days' | 'thisMonth' | 'custom';

interface DateRangePickerProps {
    value: DateRange;
    onChange: (value: DateRange) => void;
}

const dateRangeLabels: Record<DateRange, string> = {
    today: 'Today',
    yesterday: 'Yesterday',
    last7days: 'Last 7 Days',
    last30days: 'Last 30 Days',
    thisMonth: 'This Month',
    custom: 'Custom Range',
};

export function DateRangePicker({ value, onChange }: DateRangePickerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (newValue: DateRange) => {
        onChange(newValue);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-brand-border hover:bg-gray-50 transition-colors"
            >
                <Calendar size={16} className="text-brand-muted" />
                <span className="text-sm font-medium text-brand-text">
                    {dateRangeLabels[value]}
                </span>
                <ChevronDown
                    size={14}
                    className={`text-brand-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-brand-border z-50 py-1 animate-fade-in">
                    {(Object.keys(dateRangeLabels) as DateRange[]).map((key) => (
                        <button
                            key={key}
                            onClick={() => handleSelect(key)}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-brand-gray transition-colors ${value === key
                                    ? 'bg-brand-blue/10 text-brand-blue font-medium'
                                    : 'text-brand-text'
                                }`}
                        >
                            {dateRangeLabels[key]}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
