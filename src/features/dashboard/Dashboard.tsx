import { MetricCard } from '../../components/ui/MetricCard';
import { ActivityFeed } from '../../components/ui/ActivityFeed';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { QuickActions } from '../../components/ui/QuickActions';
import { LeadsChart } from './LeadsChart';
import { RecentLeadsTable } from './RecentLeadsTable';
import { formatBDTSimple } from '../../lib/utils';
import type { Lead, LeadsByDay } from '../../types';

// Mock data for demonstration
const mockStats = {
    totalLeads: 1247,
    newToday: 23,
    converted: 312,
    totalRevenue: 2450000,
    conversionRate: 25,
    contactRate: 68,
};

const mockChartData: LeadsByDay[] = [
    { date: '11 Dec', count: 12 },
    { date: '12 Dec', count: 19 },
    { date: '13 Dec', count: 15 },
    { date: '14 Dec', count: 28 },
    { date: '15 Dec', count: 22 },
    { date: '16 Dec', count: 31 },
    { date: '17 Dec', count: 23 },
];

const mockRecentLeads: Lead[] = [
    {
        id: '1',
        created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        name: 'Rafiqul Islam',
        phone: '01712345678',
        status: 'new',
        source: 'facebook_form',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: 'fb_123',
        notes: null,
    },
    {
        id: '2',
        created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
        name: 'Fatema Begum',
        phone: '01898765432',
        status: 'contacted',
        source: 'messenger',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: null,
        notes: 'Interested in premium package',
    },
    {
        id: '3',
        created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
        name: 'Kamal Hossain',
        phone: '01611223344',
        status: 'converted',
        source: 'whatsapp',
        sale_amount: 15000,
        assigned_to: null,
        facebook_lead_id: null,
        notes: null,
    },
    {
        id: '4',
        created_at: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
        name: 'Nasreen Akter',
        phone: '01755667788',
        status: 'new',
        source: 'facebook_form',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: 'fb_456',
        notes: null,
    },
    {
        id: '5',
        created_at: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
        name: 'Abdullah Rahman',
        phone: '01322334455',
        status: 'lost',
        source: 'manual',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: null,
        notes: 'Not interested',
    },
];

export function Dashboard() {
    return (
        <div className="flex flex-col gap-6 animate-fade-in">
            {/* Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Total Leads"
                    value={mockStats.totalLeads.toLocaleString()}
                    trend="up"
                    trendValue="+12%"
                    trendLabel="vs last 7 days"
                />
                <MetricCard
                    title="New Today"
                    value={mockStats.newToday}
                    trend="up"
                    trendValue="+8%"
                    trendLabel="vs yesterday"
                />
                <MetricCard
                    title="Converted"
                    value={mockStats.converted}
                    trend="up"
                    trendValue="+5%"
                    trendLabel="vs last 7 days"
                    valueColor="green"
                />
                <MetricCard
                    title="Total Revenue"
                    value={formatBDTSimple(mockStats.totalRevenue)}
                    trend="up"
                    trendValue="+15%"
                    trendLabel="vs last 7 days"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Left Column - 2/3 width */}
                <div className="xl:col-span-2 flex flex-col gap-6">
                    {/* Chart Card */}
                    <div className="ef-card">
                        <div className="ef-card-header">
                            <span>Leads Over Time</span>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-brand-blue"></span>
                                <span className="text-sm text-brand-muted">Leads</span>
                            </div>
                        </div>
                        <div className="ef-card-content" style={{ minHeight: '300px' }}>
                            <LeadsChart data={mockChartData} />
                        </div>
                    </div>

                    {/* Recent Leads Card */}
                    <div className="ef-card">
                        <div className="ef-card-header">
                            <span>Recent Leads</span>
                            <button className="text-sm text-brand-blue hover:underline">View All</button>
                        </div>
                        <div className="p-0">
                            <RecentLeadsTable leads={mockRecentLeads} />
                        </div>
                    </div>
                </div>

                {/* Right Column - 1/3 width */}
                <div className="flex flex-col gap-6">
                    {/* Conversion Metrics Card */}
                    <div className="ef-card">
                        <div className="ef-card-header">
                            <span>Conversion Metrics</span>
                        </div>
                        <div className="ef-card-content">
                            <div className="flex justify-around items-center py-4">
                                <ProgressRing
                                    value={mockStats.conversionRate}
                                    size={90}
                                    strokeWidth={8}
                                    label="Conversion"
                                    sublabel="of total leads"
                                    color="green"
                                />
                                <ProgressRing
                                    value={mockStats.contactRate}
                                    size={90}
                                    strokeWidth={8}
                                    label="Contact Rate"
                                    sublabel="leads contacted"
                                    color="blue"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Activity Feed */}
                    <ActivityFeed />
                </div>
            </div>

            {/* Mobile FAB */}
            <QuickActions />
        </div>
    );
}
