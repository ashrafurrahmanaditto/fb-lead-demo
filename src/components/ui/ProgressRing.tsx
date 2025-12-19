interface ProgressRingProps {
    value: number; // 0-100
    size?: number;
    strokeWidth?: number;
    label?: string;
    sublabel?: string;
    color?: 'blue' | 'green' | 'yellow' | 'red';
}

const colorMap = {
    blue: '#60A8EF',
    green: '#10B35E',
    yellow: '#F1B61F',
    red: '#AC1620',
};

export function ProgressRing({
    value,
    size = 100,
    strokeWidth = 8,
    label,
    sublabel,
    color = 'blue',
}: ProgressRingProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className="flex flex-col items-center">
            <div className="relative" style={{ width: size, height: size }}>
                {/* Background circle */}
                <svg className="w-full h-full -rotate-90">
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#E8EAEE"
                        strokeWidth={strokeWidth}
                        fill="none"
                    />
                    {/* Progress circle */}
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={colorMap[color]}
                        strokeWidth={strokeWidth}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        className="transition-all duration-500 ease-out"
                    />
                </svg>
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-brand-navy">{value}%</span>
                </div>
            </div>
            {label && (
                <div className="text-center mt-2">
                    <p className="text-sm font-medium text-brand-text">{label}</p>
                    {sublabel && (
                        <p className="text-xs text-brand-muted">{sublabel}</p>
                    )}
                </div>
            )}
        </div>
    );
}
