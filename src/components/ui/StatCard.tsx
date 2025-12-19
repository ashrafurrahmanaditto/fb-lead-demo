import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StatCardProps {
    label: string;
    value: string | number;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    icon: LucideIcon;
    iconColor?: string;
    className?: string;
}

export function StatCard({
    label,
    value,
    trend,
    icon: Icon,
    iconColor = 'text-brand-blue',
    className,
}: StatCardProps) {
    return (
        <div
            className={cn(
                'bg-white border border-brand-border rounded-md p-4 shadow-card',
                className
            )}
        >
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-xs text-brand-muted uppercase font-medium tracking-wide">
                        {label}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-brand-text">{value}</p>
                    {trend && (
                        <div className="mt-2 flex items-center gap-1">
                            <span
                                className={cn(
                                    'text-xs font-medium',
                                    trend.isPositive ? 'text-status-converted' : 'text-status-lost'
                                )}
                            >
                                {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
                            </span>
                            <span className="text-xxs text-brand-muted">vs last week</span>
                        </div>
                    )}
                </div>
                <div
                    className={cn(
                        'w-10 h-10 rounded-md flex items-center justify-center bg-gray-50',
                        iconColor
                    )}
                >
                    <Icon size={20} />
                </div>
            </div>
        </div>
    );
}
