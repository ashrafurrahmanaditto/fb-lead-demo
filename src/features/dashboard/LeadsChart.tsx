import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import type { LeadsByDay } from '../../types';

interface LeadsChartProps {
    data: LeadsByDay[];
}

export function LeadsChart({ data }: LeadsChartProps) {
    return (
        <div className="bg-white border border-brand-border rounded-md p-4 shadow-card">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-brand-text">Leads Over Last 7 Days</h3>
            </div>
            <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#60A8EF" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#60A8EF" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#DBDEE5" vertical={false} />
                        <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: '#6b7280' }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 11, fill: '#6b7280' }}
                            dx={-10}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1E3557',
                                border: 'none',
                                borderRadius: '6px',
                                padding: '8px 12px',
                            }}
                            labelStyle={{ color: '#fff', fontSize: 12, marginBottom: 4 }}
                            itemStyle={{ color: '#fff', fontSize: 12 }}
                            formatter={(value: number | undefined) => [value ?? 0, 'Leads']}
                        />
                        <Area
                            type="monotone"
                            dataKey="count"
                            stroke="#60A8EF"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorLeads)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
