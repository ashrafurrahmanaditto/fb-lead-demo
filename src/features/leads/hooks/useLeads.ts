import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../../lib/supabase';
import type { Lead, LeadFormData, LeadFilters, PaginatedResponse, PaginationParams } from '../../../types';

// Fetch leads with pagination and filters
export function useLeads(
    pagination: PaginationParams,
    filters: LeadFilters = {}
) {
    return useQuery({
        queryKey: ['leads', pagination, filters],
        queryFn: async (): Promise<PaginatedResponse<Lead>> => {
            let query = supabase
                .from('leads')
                .select('*', { count: 'exact' });

            // Apply filters
            if (filters.status) {
                query = query.eq('status', filters.status);
            }
            if (filters.source) {
                query = query.eq('source', filters.source);
            }
            if (filters.search) {
                query = query.or(`name.ilike.%${filters.search}%,phone.ilike.%${filters.search}%`);
            }

            // Apply pagination
            const from = (pagination.page - 1) * pagination.pageSize;
            const to = from + pagination.pageSize - 1;
            query = query.range(from, to).order('created_at', { ascending: false });

            const { data, count, error } = await query;

            if (error) {
                throw new Error(error.message);
            }

            const total = count || 0;
            const totalPages = Math.ceil(total / pagination.pageSize);

            return {
                data: data as Lead[],
                total,
                page: pagination.page,
                pageSize: pagination.pageSize,
                totalPages,
            };
        },
    });
}

// Fetch single lead
export function useLead(id: string | null) {
    return useQuery({
        queryKey: ['lead', id],
        queryFn: async () => {
            if (!id) return null;

            const { data, error } = await supabase
                .from('leads')
                .select('*')
                .eq('id', id)
                .single();

            if (error) {
                throw new Error(error.message);
            }

            return data as Lead;
        },
        enabled: !!id,
    });
}

// Create lead mutation
export function useCreateLead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: LeadFormData) => {
            const { data: newLead, error } = await supabase
                .from('leads')
                .insert([{
                    name: data.name,
                    phone: data.phone,
                    status: data.status,
                    source: data.source,
                    sale_amount: data.sale_amount || null,
                    notes: data.notes || null,
                }])
                .select()
                .single();

            if (error) {
                throw new Error(error.message);
            }

            return newLead as Lead;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['leads'] });
        },
    });
}

// Update lead mutation
export function useUpdateLead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: string; data: Partial<LeadFormData> }) => {
            const { data: updatedLead, error } = await supabase
                .from('leads')
                .update(data)
                .eq('id', id)
                .select()
                .single();

            if (error) {
                throw new Error(error.message);
            }

            return updatedLead as Lead;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['leads'] });
        },
    });
}

// Delete lead mutation
export function useDeleteLead() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from('leads')
                .delete()
                .eq('id', id);

            if (error) {
                throw new Error(error.message);
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['leads'] });
        },
    });
}

// Fetch dashboard stats
export function useDashboardStats() {
    return useQuery({
        queryKey: ['dashboard-stats'],
        queryFn: async () => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Get total leads
            const { count: totalLeads } = await supabase
                .from('leads')
                .select('*', { count: 'exact', head: true });

            // Get new leads today
            const { count: newToday } = await supabase
                .from('leads')
                .select('*', { count: 'exact', head: true })
                .gte('created_at', today.toISOString());

            // Get converted leads
            const { count: converted } = await supabase
                .from('leads')
                .select('*', { count: 'exact', head: true })
                .eq('status', 'converted');

            // Get total revenue
            const { data: revenueData } = await supabase
                .from('leads')
                .select('sale_amount')
                .eq('status', 'converted')
                .not('sale_amount', 'is', null);

            const totalRevenue = revenueData?.reduce((sum, lead) => sum + (lead.sale_amount || 0), 0) || 0;

            return {
                totalLeads: totalLeads || 0,
                newToday: newToday || 0,
                converted: converted || 0,
                totalRevenue,
                conversionRate: totalLeads ? ((converted || 0) / totalLeads) * 100 : 0,
            };
        },
    });
}

// Fetch leads by day for chart
export function useLeadsByDay(days: number = 7) {
    return useQuery({
        queryKey: ['leads-by-day', days],
        queryFn: async () => {
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - days);
            startDate.setHours(0, 0, 0, 0);

            const { data, error } = await supabase
                .from('leads')
                .select('created_at')
                .gte('created_at', startDate.toISOString())
                .order('created_at', { ascending: true });

            if (error) {
                throw new Error(error.message);
            }

            // Group by day
            const groupedByDay: Record<string, number> = {};
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

            // Initialize all days with 0
            for (let i = days - 1; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                const key = `${date.getDate()} ${months[date.getMonth()]}`;
                groupedByDay[key] = 0;
            }

            // Count leads per day
            data?.forEach((lead) => {
                const date = new Date(lead.created_at);
                const key = `${date.getDate()} ${months[date.getMonth()]}`;
                if (key in groupedByDay) {
                    groupedByDay[key]++;
                }
            });

            return Object.entries(groupedByDay).map(([date, count]) => ({
                date,
                count,
            }));
        },
    });
}
