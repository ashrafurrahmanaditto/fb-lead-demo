import { Plus, Download, Phone, FileText } from 'lucide-react';
import { useState } from 'react';

interface QuickActionsProps {
    onAddLead?: () => void;
    onExport?: () => void;
}

export function QuickActions({ onAddLead, onExport }: QuickActionsProps) {
    const [isOpen, setIsOpen] = useState(false);

    const actions = [
        { icon: Plus, label: 'Add Lead', onClick: onAddLead, color: 'bg-brand-blue' },
        { icon: Download, label: 'Export', onClick: onExport, color: 'bg-status-converted' },
        { icon: Phone, label: 'Call Lead', onClick: () => { }, color: 'bg-brand-yellow' },
        { icon: FileText, label: 'Reports', onClick: () => { }, color: 'bg-brand-navy' },
    ];

    return (
        <div className="fixed bottom-6 right-6 z-50 md:hidden">
            {/* Action buttons */}
            <div
                className={`flex flex-col-reverse gap-2 mb-2 transition-all duration-200 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
            >
                {actions.map((action) => {
                    const Icon = action.icon;
                    return (
                        <button
                            key={action.label}
                            onClick={() => {
                                action.onClick?.();
                                setIsOpen(false);
                            }}
                            className={`w-12 h-12 rounded-full ${action.color} text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform`}
                            title={action.label}
                        >
                            <Icon size={20} />
                        </button>
                    );
                })}
            </div>

            {/* Main FAB */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full bg-brand-blue text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105 ${isOpen ? 'rotate-45' : ''
                    }`}
            >
                <Plus size={28} />
            </button>
        </div>
    );
}
