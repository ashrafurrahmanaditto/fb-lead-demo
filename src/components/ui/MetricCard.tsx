import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
    title: string;
    value: string | number;
    previousValue?: string | number;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    trendLabel?: string;
    valueColor?: 'default' | 'green' | 'red';
}

export function MetricCard({
    title,
    value,
    trend,
    trendValue,
    trendLabel = 'vs previous period',
    valueColor = 'default',
}: MetricCardProps) {
    const valueColorClass = {
        default: 'text-[#1E3557]',
        green: 'text-[#076434]',
        red: 'text-[#AC1620]',
    }[valueColor];

    return (
        <div className="ef-card flex flex-col">
            {/* Card Header */}
            <div className="ef-card-header">
                <span>{title}</span>
            </div>

            {/* Card Content */}
            <div className="ef-card-content flex flex-col gap-3">
                {/* Main Value */}
                <div className="flex items-start justify-between">
                    <span className={`ef-metric-value ${valueColorClass}`}>
                        {value}
                    </span>

                    {/* Trend Badge */}
                    {trend && trendValue && (
                        <div
                            className={trend === 'up' ? 'ef-trending-up' : 'ef-trending-down'}
                        >
                            {trend === 'up' ? (
                                <TrendingUp size={12} className="mr-1" />
                            ) : (
                                <TrendingDown size={12} className="mr-1" />
                            )}
                            {trendValue}
                        </div>
                    )}
                </div>

                {/* Trend Label */}
                {trendLabel && (
                    <div className="text-[#62728A] text-xs">
                        {trendLabel}
                    </div>
                )}
            </div>
        </div>
    );
}
