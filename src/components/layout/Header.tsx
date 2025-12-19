import { Bell, Search, ChevronDown } from 'lucide-react';
import { getInitials } from '../../lib/utils';

interface HeaderProps {
    title?: string;
}

export function Header({ title = 'Dashboard' }: HeaderProps) {
    // Mock user for now
    const user = {
        name: 'Admin User',
        email: 'admin@example.com',
    };

    return (
        <header className="sticky top-0 z-30 bg-white border-b border-brand-border">
            {/* Main header row */}
            <div className="flex items-center justify-between h-14 px-6">
                {/* Left section - Title */}
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold text-brand-navy">{title}</h1>
                </div>

                {/* Right section */}
                <div className="flex items-center gap-3">
                    {/* Search */}
                    <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-brand-gray rounded-lg border border-brand-border">
                        <Search size={16} className="text-brand-muted" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-transparent border-none outline-none text-sm w-32 placeholder:text-brand-muted"
                        />
                    </div>

                    {/* Notifications */}
                    <button className="relative p-2 rounded-lg hover:bg-brand-gray transition-colors">
                        <Bell size={20} className="text-brand-muted" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-status-lost rounded-full" />
                    </button>

                    {/* User dropdown */}
                    <div className="flex items-center gap-2 pl-3 border-l border-brand-border cursor-pointer hover:bg-brand-gray rounded-lg transition-colors p-2 -mr-2">
                        <div className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center text-xs font-medium">
                            {getInitials(user.name)}
                        </div>
                        <div className="hidden sm:block">
                            <p className="text-sm font-medium text-brand-text">{user.name}</p>
                        </div>
                        <ChevronDown size={16} className="text-brand-muted" />
                    </div>
                </div>
            </div>
        </header>
    );
}
