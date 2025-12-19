import { StatusBadge, SourceBadge } from '../../components/ui/Badge';
import { formatRelativeTime, formatBDTSimple } from '../../lib/utils';
import type { Lead } from '../../types';

interface RecentLeadsTableProps {
    leads: Lead[];
}

export function RecentLeadsTable({ leads }: RecentLeadsTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full" style={{ fontSize: '12px' }}>
                <thead>
                    <tr style={{ backgroundColor: '#E8EAEE' }}>
                        <th className="font-semibold text-left px-3 py-2" style={{ color: '#1E3557' }}>Name</th>
                        <th className="font-semibold text-left px-3 py-2" style={{ color: '#1E3557' }}>Phone</th>
                        <th className="font-semibold text-left px-3 py-2" style={{ color: '#1E3557' }}>Status</th>
                        <th className="font-semibold text-left px-3 py-2" style={{ color: '#1E3557' }}>Source</th>
                        <th className="font-semibold text-left px-3 py-2" style={{ color: '#1E3557' }}>Amount</th>
                        <th className="font-semibold text-left px-3 py-2" style={{ color: '#1E3557' }}>Time</th>
                    </tr>
                </thead>
                <tbody>
                    {leads.length === 0 ? (
                        <tr>
                            <td colSpan={6} className="text-center py-8" style={{ color: '#62728A' }}>
                                No leads found
                            </td>
                        </tr>
                    ) : (
                        leads.map((lead, index) => (
                            <tr
                                key={lead.id}
                                className="transition-colors hover:bg-[#E8EAEE]"
                                style={{
                                    borderBottom: index < leads.length - 1 ? '1px solid rgba(0,0,0,0.15)' : 'none'
                                }}
                            >
                                <td className="px-3 py-2">
                                    <span className="font-medium" style={{ color: '#1E3557' }}>{lead.name}</span>
                                </td>
                                <td className="px-3 py-2" style={{ color: '#62728A' }}>
                                    {lead.phone}
                                </td>
                                <td className="px-3 py-2">
                                    <StatusBadge status={lead.status} />
                                </td>
                                <td className="px-3 py-2">
                                    <SourceBadge source={lead.source} />
                                </td>
                                <td className="px-3 py-2" style={{ color: '#1E3557' }}>
                                    {lead.sale_amount ? formatBDTSimple(lead.sale_amount) : '—'}
                                </td>
                                <td className="px-3 py-2" style={{ color: '#62728A' }}>
                                    {formatRelativeTime(lead.created_at)}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
