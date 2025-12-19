import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useUIStore } from '../../store/uiStore';

// Map routes to page titles
const pageTitles: Record<string, string> = {
    '/': 'Dashboard',
    '/leads': 'Leads',
    '/reports': 'Reports',
    '/settings': 'Settings',
};

export function DashboardLayout() {
    const { sidebarCollapsed } = useUIStore();
    const location = useLocation();
    const title = pageTitles[location.pathname] || 'Dashboard';

    return (
        <div className="flex min-h-screen" style={{ backgroundColor: '#F8F8FB' }}>
            {/* Sidebar */}
            <Sidebar />

            {/* Main content wrapper */}
            <div
                className="flex-1 flex flex-col transition-all duration-300 ease-in-out"
                style={{ marginLeft: sidebarCollapsed ? '50px' : '235px' }}
            >
                {/* Header */}
                <Header title={title} />

                {/* Page content */}
                <main className="flex-1 overflow-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
