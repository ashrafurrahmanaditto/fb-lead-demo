import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    BarChart3,
    Settings,
    LogOut,
    HelpCircle,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useUIStore } from '../../store/uiStore';

interface NavItem {
    label: string;
    path: string;
    icon: React.ReactNode;
}

const navItems: NavItem[] = [
    { label: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { label: 'Leads', path: '/leads', icon: <Users size={20} /> },
    { label: 'Reports', path: '/reports', icon: <BarChart3 size={20} /> },
    { label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
];

export function Sidebar() {
    const { sidebarCollapsed, setSidebarCollapsed } = useUIStore();

    const toggleCollapse = () => {
        setSidebarCollapsed(!sidebarCollapsed);
    };

    return (
        <aside
            className={cn(
                'fixed top-0 left-0 z-[700] h-screen bg-[#1E3557] flex flex-col transition-all duration-300 ease-in-out',
                sidebarCollapsed ? 'w-[50px]' : 'w-[235px]'
            )}
        >
            {/* Logo Section */}
            <div
                className={cn(
                    'flex items-center h-[50px] border-b border-white/10',
                    sidebarCollapsed ? 'justify-center px-0' : 'justify-between px-4'
                )}
            >
                {!sidebarCollapsed && (
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-md bg-[#60A8EF] flex items-center justify-center">
                            <span className="text-white text-xs font-bold">FB</span>
                        </div>
                        <span className="text-white font-semibold text-sm">Lead CRM</span>
                    </div>
                )}

                {/* Toggle Button */}
                <button
                    onClick={toggleCollapse}
                    className="w-[38px] h-[38px] flex items-center justify-center rounded-md text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                    title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                    {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 py-3 overflow-y-auto overflow-x-hidden">
                <ul className="space-y-1 px-1.5">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                title={sidebarCollapsed ? item.label : undefined}
                                className={({ isActive }) =>
                                    cn(
                                        'flex items-center gap-3 rounded-md text-sm font-medium transition-all duration-200',
                                        sidebarCollapsed
                                            ? 'w-[38px] h-[38px] justify-center mx-auto'
                                            : 'px-3 py-2.5',
                                        isActive
                                            ? 'bg-white/15 text-white'
                                            : 'text-white/70 hover:bg-white/10 hover:text-white'
                                    )
                                }
                            >
                                <span className="flex-shrink-0">{item.icon}</span>
                                {!sidebarCollapsed && <span>{item.label}</span>}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Separator */}
            <div className={cn(
                'h-px bg-white/30 my-2',
                sidebarCollapsed ? 'mx-3' : 'mx-4'
            )} />

            {/* Bottom Items */}
            <div className="pb-3 px-1.5 space-y-1">
                <button
                    title="Help"
                    className={cn(
                        'flex items-center gap-3 rounded-md text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200',
                        sidebarCollapsed
                            ? 'w-[38px] h-[38px] justify-center mx-auto'
                            : 'px-3 py-2.5 w-full'
                    )}
                >
                    <HelpCircle size={20} />
                    {!sidebarCollapsed && <span>Help</span>}
                </button>
                <button
                    title="Logout"
                    className={cn(
                        'flex items-center gap-3 rounded-md text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200',
                        sidebarCollapsed
                            ? 'w-[38px] h-[38px] justify-center mx-auto'
                            : 'px-3 py-2.5 w-full'
                    )}
                >
                    <LogOut size={20} />
                    {!sidebarCollapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
}
