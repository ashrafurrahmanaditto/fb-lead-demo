import { useState } from 'react';
import { Download, FileSpreadsheet, Filter } from 'lucide-react';
import { DateRangePicker, type DateRange } from '../../components/ui/DateRangePicker';
import { StatusBadge, SourceBadge } from '../../components/ui/Badge';
import { formatBDTSimple, formatRelativeTime } from '../../lib/utils';
import type { Lead } from '../../types';

// Mock data for the report
const mockLeadsData: Lead[] = [
    {
        id: '1',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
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
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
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
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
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
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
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
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
        name: 'Abdullah Rahman',
        phone: '01322334455',
        status: 'lost',
        source: 'manual',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: null,
        notes: 'Not interested',
    },
    {
        id: '6',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
        name: 'Shirin Akhter',
        phone: '01912345678',
        status: 'converted',
        source: 'facebook_form',
        sale_amount: 25000,
        assigned_to: null,
        facebook_lead_id: 'fb_789',
        notes: 'Premium customer',
    },
    {
        id: '7',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
        name: 'Mohammad Ali',
        phone: '01812345678',
        status: 'contacted',
        source: 'whatsapp',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: null,
        notes: 'Follow up next week',
    },
    {
        id: '8',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 144).toISOString(),
        name: 'Ayesha Siddika',
        phone: '01512345678',
        status: 'converted',
        source: 'messenger',
        sale_amount: 18000,
        assigned_to: null,
        facebook_lead_id: null,
        notes: null,
    },
];

export function ReportsPage() {
    const [dateRange, setDateRange] = useState<DateRange>('last7days');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [sourceFilter, setSourceFilter] = useState<string>('all');

    // Total count for display
    const totalLeads = mockLeadsData.length;


    // Filter leads
    const filteredLeads = mockLeadsData.filter(lead => {
        if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
        if (sourceFilter !== 'all' && lead.source !== sourceFilter) return false;
        return true;
    });

    const handleExport = () => {
        // In production, this would generate a CSV/Excel file
        alert('Export functionality - would generate CSV/Excel report');
    };

    return (
        <div className="flex flex-col gap-6 animate-fade-in">
            {/* Page Header with Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-brand-navy">Reports</h1>
                    <p className="text-sm text-brand-muted mt-1">
                        View and export lead reports
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <DateRangePicker value={dateRange} onChange={setDateRange} />
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-4 py-2 bg-status-converted text-white rounded-lg text-sm font-medium hover:bg-status-converted/90 transition-colors"
                    >
                        <Download size={16} />
                        Export Report
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                    <Filter size={16} className="text-brand-muted" />
                    <span className="text-sm font-medium text-brand-text">Filters:</span>
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-1.5 bg-white border border-brand-border rounded-lg text-sm"
                >
                    <option value="all">All Status</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="converted">Converted</option>
                    <option value="lost">Lost</option>
                </select>
                <select
                    value={sourceFilter}
                    onChange={(e) => setSourceFilter(e.target.value)}
                    className="px-3 py-1.5 bg-white border border-brand-border rounded-lg text-sm"
                >
                    <option value="all">All Sources</option>
                    <option value="facebook_form">Facebook Form</option>
                    <option value="messenger">Messenger</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="manual">Manual</option>
                </select>
                <span className="text-sm text-brand-muted ml-auto">
                    Showing {filteredLeads.length} of {totalLeads} leads
                </span>
            </div>

            {/* Data Table */}
            <div className="ef-card">
                <div className="ef-card-header">
                    <div className="flex items-center gap-2">
                        <FileSpreadsheet size={18} />
                        <span>Leads Report</span>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Status</th>
                                <th>Source</th>
                                <th>Sale Amount</th>
                                <th>Created</th>
                                <th>Notes</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLeads.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center py-8 text-brand-muted">
                                        No leads found matching filters
                                    </td>
                                </tr>
                            ) : (
                                filteredLeads.map((lead) => (
                                    <tr key={lead.id}>
                                        <td className="font-medium text-brand-navy">{lead.name}</td>
                                        <td className="text-brand-muted">{lead.phone}</td>
                                        <td><StatusBadge status={lead.status} /></td>
                                        <td><SourceBadge source={lead.source} /></td>
                                        <td className="text-brand-navy">
                                            {lead.sale_amount ? formatBDTSimple(lead.sale_amount) : '—'}
                                        </td>
                                        <td className="text-brand-muted text-sm">
                                            {formatRelativeTime(lead.created_at)}
                                        </td>
                                        <td className="text-brand-muted text-sm max-w-[200px] truncate">
                                            {lead.notes || '—'}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
