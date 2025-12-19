import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Merge Tailwind classes with clsx
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Format currency as BDT (Bangladesh Taka)
export function formatBDT(amount: number): string {
    return new Intl.NumberFormat('bn-BD', {
        style: 'currency',
        currency: 'BDT',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
}

// Alternative BDT format with ৳ symbol for simpler display
export function formatBDTSimple(amount: number): string {
    return `৳ ${new Intl.NumberFormat('en-BD', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount)}`;
}

// Format date as "dd MMM, yyyy" (e.g., "17 Dec, 2025")
export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month}, ${year}`;
}

// Format relative time (e.g., "2 hours ago")
export function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return formatDate(dateString);
}

// Get status color class
export function getStatusColor(status: string): string {
    const colors: Record<string, string> = {
        new: 'bg-status-new',
        contacted: 'bg-status-contacted',
        converted: 'bg-status-converted',
        lost: 'bg-status-lost',
    };
    return colors[status] || 'bg-gray-500';
}

// Get status text color class
export function getStatusTextColor(status: string): string {
    const colors: Record<string, string> = {
        new: 'text-status-new',
        contacted: 'text-status-contacted',
        converted: 'text-status-converted',
        lost: 'text-status-lost',
    };
    return colors[status] || 'text-gray-500';
}

// Get source display name
export function getSourceDisplayName(source: string): string {
    const names: Record<string, string> = {
        facebook_form: 'Facebook Form',
        messenger: 'Messenger',
        whatsapp: 'WhatsApp',
        manual: 'Manual Entry',
    };
    return names[source] || source;
}

// Capitalize first letter
export function capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Generate initials from name
export function getInitials(name: string): string {
    return name
        .split(' ')
        .map(part => part.charAt(0))
        .join('')
        .toUpperCase()
        .slice(0, 2);
}
