import { create } from 'zustand';

interface UIState {
    // Sidebar state
    sidebarOpen: boolean;
    sidebarCollapsed: boolean;

    // Modal states
    addLeadModalOpen: boolean;
    editLeadModalOpen: boolean;
    editLeadId: string | null;

    // Actions
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;
    setSidebarCollapsed: (collapsed: boolean) => void;
    openAddLeadModal: () => void;
    closeAddLeadModal: () => void;
    openEditLeadModal: (leadId: string) => void;
    closeEditLeadModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
    // Initial state
    sidebarOpen: true,
    sidebarCollapsed: false,
    addLeadModalOpen: false,
    editLeadModalOpen: false,
    editLeadId: null,

    // Actions
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
    openAddLeadModal: () => set({ addLeadModalOpen: true }),
    closeAddLeadModal: () => set({ addLeadModalOpen: false }),
    openEditLeadModal: (leadId) => set({ editLeadModalOpen: true, editLeadId: leadId }),
    closeEditLeadModal: () => set({ editLeadModalOpen: false, editLeadId: null }),
}));
