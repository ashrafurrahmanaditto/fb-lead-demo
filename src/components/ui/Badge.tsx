import { cn } from '../../lib/utils';
import type { LeadStatus, LeadSource } from '../../types';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'default' | 'status' | 'source';
    status?: LeadStatus;
    className?: string;
}

const statusStyles: Record<LeadStatus, string> = {
    new: 'bg-status-new/10 text-status-new border-status-new/20',
    contacted: 'bg-status-contacted/10 text-status-contacted border-status-contacted/20',
    converted: 'bg-status-converted/10 text-status-converted border-status-converted/20',
    lost: 'bg-status-lost/10 text-status-lost border-status-lost/20',
};

export function Badge({ children, variant = 'default', status, className }: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border',
                variant === 'status' && status ? statusStyles[status] : 'bg-gray-100 text-brand-muted border-gray-200',
                className
            )}
        >
            {children}
        </span>
    );
}

interface StatusBadgeProps {
    status: LeadStatus;
    className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
    const labels: Record<LeadStatus, string> = {
        new: 'New',
        contacted: 'Contacted',
        converted: 'Converted',
        lost: 'Lost',
    };

    return (
        <Badge variant="status" status={status} className={className}>
            {labels[status]}
        </Badge>
    );
}

interface SourceBadgeProps {
    source: LeadSource;
    className?: string;
}

const sourceStyles: Record<LeadSource, string> = {
    facebook_form: 'bg-blue-50 text-blue-600 border-blue-200',
    messenger: 'bg-purple-50 text-purple-600 border-purple-200',
    whatsapp: 'bg-green-50 text-green-600 border-green-200',
    manual: 'bg-gray-50 text-gray-600 border-gray-200',
};

const sourceLabels: Record<LeadSource, string> = {
    facebook_form: 'Facebook',
    messenger: 'Messenger',
    whatsapp: 'WhatsApp',
    manual: 'Manual',
};

export function SourceBadge({ source, className }: SourceBadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border',
                sourceStyles[source],
                className
            )}
        >
            {sourceLabels[source]}
        </span>
    );
}
