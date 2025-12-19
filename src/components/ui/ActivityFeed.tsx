import { User, Phone, CheckCircle, XCircle, MessageSquare, Clock } from 'lucide-react';

interface Activity {
    id: string;
    type: 'new_lead' | 'contacted' | 'converted' | 'lost' | 'note_added';
    leadName: string;
    timestamp: Date;
    description?: string;
}

interface ActivityFeedProps {
    activities?: Activity[];
}

const mockActivities: Activity[] = [
    { id: '1', type: 'new_lead', leadName: 'Rafiqul Islam', timestamp: new Date(Date.now() - 1000 * 60 * 5) },
    { id: '2', type: 'contacted', leadName: 'Fatema Begum', timestamp: new Date(Date.now() - 1000 * 60 * 23) },
    { id: '3', type: 'converted', leadName: 'Kamal Hossain', timestamp: new Date(Date.now() - 1000 * 60 * 45), description: '৳15,000' },
    { id: '4', type: 'note_added', leadName: 'Nasreen Akter', timestamp: new Date(Date.now() - 1000 * 60 * 67), description: 'Interested in premium package' },
    { id: '5', type: 'lost', leadName: 'Abdullah Rahman', timestamp: new Date(Date.now() - 1000 * 60 * 120), description: 'Not interested' },
    { id: '6', type: 'new_lead', leadName: 'Shirin Akhter', timestamp: new Date(Date.now() - 1000 * 60 * 180) },
];

const activityConfig = {
    new_lead: {
        icon: User,
        color: 'bg-brand-blue',
        text: 'New lead added',
    },
    contacted: {
        icon: Phone,
        color: 'bg-brand-yellow',
        text: 'Lead contacted',
    },
    converted: {
        icon: CheckCircle,
        color: 'bg-status-converted',
        text: 'Lead converted',
    },
    lost: {
        icon: XCircle,
        color: 'bg-status-lost',
        text: 'Lead lost',
    },
    note_added: {
        icon: MessageSquare,
        color: 'bg-brand-muted',
        text: 'Note added',
    },
};

function formatTimeAgo(date: Date): string {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
}

export function ActivityFeed({ activities = mockActivities }: ActivityFeedProps) {
    return (
        <div className="ef-card h-full">
            <div className="ef-card-header">
                <span>Recent Activity</span>
                <button className="text-sm text-brand-blue hover:underline">View All</button>
            </div>
            <div className="divide-y divide-brand-border">
                {activities.map((activity) => {
                    const config = activityConfig[activity.type];
                    const Icon = config.icon;

                    return (
                        <div
                            key={activity.id}
                            className="flex items-start gap-3 p-4 hover:bg-brand-gray/50 transition-colors cursor-pointer"
                        >
                            <div className={`w-8 h-8 rounded-full ${config.color} flex items-center justify-center flex-shrink-0`}>
                                <Icon size={16} className="text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-brand-text">
                                    <span className="font-semibold">{activity.leadName}</span>
                                    <span className="text-brand-muted"> — {config.text}</span>
                                </p>
                                {activity.description && (
                                    <p className="text-xs text-brand-muted mt-0.5 truncate">
                                        {activity.description}
                                    </p>
                                )}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-brand-muted flex-shrink-0">
                                <Clock size={12} />
                                {formatTimeAgo(activity.timestamp)}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
