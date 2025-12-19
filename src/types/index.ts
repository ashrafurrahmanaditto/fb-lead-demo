// Lead Status
export type LeadStatus = 'new' | 'contacted' | 'converted' | 'lost';

// Lead Source
export type LeadSource = 'facebook_form' | 'messenger' | 'whatsapp' | 'manual';

// User Role
export type UserRole = 'admin' | 'staff';

// Profile interface (linked to Supabase Auth)
export interface Profile {
    id: string;
    full_name: string;
    role: UserRole;
}

// Lead interface
export interface Lead {
    id: string;
    created_at: string;
    name: string;
    phone: string;
    status: LeadStatus;
    source: LeadSource;
    sale_amount: number | null;
    assigned_to: string | null;
    facebook_lead_id: string | null;
    notes: string | null;
}

// Dashboard Statistics
export interface DashboardStats {
    totalLeads: number;
    newToday: number;
    converted: number;
    totalRevenue: number;
    conversionRate: number;
    leadsByDay: LeadsByDay[];
}

// Leads grouped by day for charts
export interface LeadsByDay {
    date: string;
    count: number;
}

// Audit Log
export interface AuditLog {
    id: string;
    user_id: string;
    action: string;
    details: Record<string, unknown>;
}

// Pagination params
export interface PaginationParams {
    page: number;
    pageSize: number;
}

// Filter params for leads
export interface LeadFilters {
    status?: LeadStatus;
    source?: LeadSource;
    search?: string;
}

// Paginated response
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

// Form data for creating/updating leads
export interface LeadFormData {
    name: string;
    phone: string;
    status: LeadStatus;
    source: LeadSource;
    sale_amount?: number;
    notes?: string;
}
