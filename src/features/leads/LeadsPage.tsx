import { useState, useMemo } from 'react';
import { Search, Plus, Filter, Eye, Pencil, Trash2 } from 'lucide-react';
import { StatusBadge, SourceBadge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Pagination } from '../../components/ui/Pagination';
import { AddLeadModal } from './AddLeadModal';
import { useUIStore } from '../../store/uiStore';
import { formatDate, formatBDTSimple } from '../../lib/utils';
import type { Lead, LeadStatus, LeadSource, LeadFilters } from '../../types';

// Mock data for demonstration (will be replaced with TanStack Query)
const mockLeads: Lead[] = [
    {
        id: '1',
        created_at: '2025-12-17T14:30:00Z',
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
        created_at: '2025-12-17T13:15:00Z',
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
        created_at: '2025-12-17T10:00:00Z',
        name: 'Kamal Hossain',
        phone: '01611223344',
        status: 'converted',
        source: 'whatsapp',
        sale_amount: 25000,
        assigned_to: null,
        facebook_lead_id: null,
        notes: 'Purchased gold package',
    },
    {
        id: '4',
        created_at: '2025-12-16T16:45:00Z',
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
        created_at: '2025-12-16T14:20:00Z',
        name: 'Abdullah Rahman',
        phone: '01322334455',
        status: 'lost',
        source: 'manual',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: null,
        notes: 'Not interested - budget constraints',
    },
    {
        id: '6',
        created_at: '2025-12-16T11:30:00Z',
        name: 'Shahidul Haque',
        phone: '01912345678',
        status: 'contacted',
        source: 'facebook_form',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: 'fb_789',
        notes: 'Callback scheduled for tomorrow',
    },
    {
        id: '7',
        created_at: '2025-12-15T09:00:00Z',
        name: 'Mita Das',
        phone: '01812345678',
        status: 'converted',
        source: 'messenger',
        sale_amount: 45000,
        assigned_to: null,
        facebook_lead_id: null,
        notes: 'Premium customer',
    },
    {
        id: '8',
        created_at: '2025-12-15T08:30:00Z',
        name: 'Jamal Uddin',
        phone: '01556677889',
        status: 'new',
        source: 'whatsapp',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: null,
        notes: null,
    },
    {
        id: '9',
        created_at: '2025-12-14T15:45:00Z',
        name: 'Shirin Akhter',
        phone: '01677889900',
        status: 'contacted',
        source: 'facebook_form',
        sale_amount: null,
        assigned_to: null,
        facebook_lead_id: 'fb_012',
        notes: 'Sent proposal',
    },
    {
        id: '10',
        created_at: '2025-12-14T12:00:00Z',
        name: 'Rahim Khan',
        phone: '01788990011',
        status: 'converted',
        source: 'manual',
        sale_amount: 18500,
        assigned_to: null,
        facebook_lead_id: null,
        notes: 'Referral from existing customer',
    },
];

const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'new', label: 'New' },
    { value: 'contacted', label: 'Contacted' },
    { value: 'converted', label: 'Converted' },
    { value: 'lost', label: 'Lost' },
];

const sourceOptions = [
    { value: '', label: 'All Sources' },
    { value: 'facebook_form', label: 'Facebook Form' },
    { value: 'messenger', label: 'Messenger' },
    { value: 'whatsapp', label: 'WhatsApp' },
    { value: 'manual', label: 'Manual' },
];

export function LeadsPage() {
    const { openAddLeadModal } = useUIStore();
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [filters, setFilters] = useState<LeadFilters>({});
    const [searchQuery, setSearchQuery] = useState('');
    const [showFilters, setShowFilters] = useState(false);

    // Filter and paginate data (mock implementation)
    const filteredLeads = useMemo(() => {
        let result = [...mockLeads];

        // Apply filters
        if (filters.status) {
            result = result.filter((lead) => lead.status === filters.status);
        }
        if (filters.source) {
            result = result.filter((lead) => lead.source === filters.source);
        }
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                (lead) =>
                    lead.name.toLowerCase().includes(query) ||
                    lead.phone.includes(query)
            );
        }

        return result;
    }, [filters, searchQuery]);

    const totalItems = filteredLeads.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const paginatedLeads = filteredLeads.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const handlePageSizeChange = (size: number) => {
        setPageSize(size);
        setCurrentPage(1);
    };

    const handleStatusFilter = (status: string) => {
        setFilters({ ...filters, status: status as LeadStatus || undefined });
        setCurrentPage(1);
    };

    const handleSourceFilter = (source: string) => {
        setFilters({ ...filters, source: source as LeadSource || undefined });
        setCurrentPage(1);
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        setCurrentPage(1);
    };

    return (
        <div className="space-y-4 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h1 className="text-xl font-semibold text-brand-text">Leads Management</h1>
                <Button leftIcon={<Plus size={18} />} onClick={openAddLeadModal}>
                    Add Lead
                </Button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white border border-brand-border rounded-md p-4 shadow-card">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Search */}
                    <div className="flex-1">
                        <Input
                            placeholder="Search by name or phone..."
                            value={searchQuery}
                            onChange={handleSearch}
                            leftIcon={<Search size={16} />}
                        />
                    </div>

                    {/* Filter Toggle (Mobile) */}
                    <Button
                        variant="secondary"
                        className="lg:hidden"
                        leftIcon={<Filter size={16} />}
                        onClick={() => setShowFilters(!showFilters)}
                    >
                        Filters
                    </Button>

                    {/* Filter Dropdowns */}
                    <div className={`flex flex-col sm:flex-row gap-3 ${showFilters ? 'block' : 'hidden lg:flex'}`}>
                        <Select
                            options={statusOptions}
                            value={filters.status || ''}
                            onChange={(e) => handleStatusFilter(e.target.value)}
                            className="w-full sm:w-40"
                        />
                        <Select
                            options={sourceOptions}
                            value={filters.source || ''}
                            onChange={(e) => handleSourceFilter(e.target.value)}
                            className="w-full sm:w-40"
                        />
                    </div>
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white border border-brand-border rounded-md shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-brand-border bg-gray-50">
                                <th className="text-xs uppercase text-brand-muted font-semibold text-left px-4 py-3">Name</th>
                                <th className="text-xs uppercase text-brand-muted font-semibold text-left px-4 py-3">Phone</th>
                                <th className="text-xs uppercase text-brand-muted font-semibold text-left px-4 py-3">Status</th>
                                <th className="text-xs uppercase text-brand-muted font-semibold text-left px-4 py-3">Source</th>
                                <th className="text-xs uppercase text-brand-muted font-semibold text-left px-4 py-3">Amount</th>
                                <th className="text-xs uppercase text-brand-muted font-semibold text-left px-4 py-3">Date</th>
                                <th className="text-xs uppercase text-brand-muted font-semibold text-left px-4 py-3 w-16">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedLeads.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="text-center py-12 text-brand-muted">
                                        <p className="text-sm">No leads found</p>
                                        <p className="text-xs mt-1">Try adjusting your filters or add a new lead</p>
                                    </td>
                                </tr>
                            ) : (
                                paginatedLeads.map((lead) => (
                                    <tr
                                        key={lead.id}
                                        className="border-b border-brand-border hover:bg-gray-50 transition-colors"
                                    >
                                        <td className="px-4 py-3">
                                            <div>
                                                <p className="text-sm font-medium text-brand-text">{lead.name}</p>
                                                {lead.notes && (
                                                    <p className="text-xxs text-brand-muted mt-0.5 truncate max-w-[200px]">
                                                        {lead.notes}
                                                    </p>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <p className="text-sm text-brand-text">{lead.phone}</p>
                                        </td>
                                        <td className="px-4 py-3">
                                            <StatusBadge status={lead.status} />
                                        </td>
                                        <td className="px-4 py-3">
                                            <SourceBadge source={lead.source} />
                                        </td>
                                        <td className="px-4 py-3">
                                            <p className="text-sm text-brand-text">
                                                {lead.sale_amount ? formatBDTSimple(lead.sale_amount) : '—'}
                                            </p>
                                        </td>
                                        <td className="px-4 py-3">
                                            <p className="text-xs text-brand-muted">{formatDate(lead.created_at)}</p>
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-1">
                                                <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="View">
                                                    <Eye size={14} className="text-brand-muted" />
                                                </button>
                                                <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Edit">
                                                    <Pencil size={14} className="text-brand-muted" />
                                                </button>
                                                <button className="p-1.5 hover:bg-red-50 rounded transition-colors" title="Delete">
                                                    <Trash2 size={14} className="text-status-lost" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalItems > 0 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        pageSize={pageSize}
                        totalItems={totalItems}
                        onPageChange={handlePageChange}
                        onPageSizeChange={handlePageSizeChange}
                    />
                )}
            </div>

            {/* Add Lead Modal */}
            <AddLeadModal />
        </div>
    );
}
