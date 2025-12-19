import { User, Bell, Shield, Database } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export function SettingsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold text-brand-text">Settings</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sidebar */}
                <div className="bg-white border border-brand-border rounded-md shadow-card p-4">
                    <nav className="space-y-1">
                        {[
                            { icon: User, label: 'Profile', active: true },
                            { icon: Bell, label: 'Notifications', active: false },
                            { icon: Shield, label: 'Security', active: false },
                            { icon: Database, label: 'Data', active: false },
                        ].map((item) => (
                            <button
                                key={item.label}
                                className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm font-medium transition-colors ${item.active
                                    ? 'bg-brand-blue/10 text-brand-blue'
                                    : 'text-brand-muted hover:bg-gray-100'
                                    }`}
                            >
                                <item.icon size={18} />
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Profile Settings */}
                    <div className="bg-white border border-brand-border rounded-md shadow-card p-6">
                        <h2 className="text-lg font-semibold text-brand-text mb-4 flex items-center gap-2">
                            <User size={20} />
                            Profile Settings
                        </h2>
                        <div className="space-y-4">
                            <Input label="Full Name" placeholder="Enter your name" defaultValue="Admin User" />
                            <Input
                                label="Email"
                                type="email"
                                placeholder="Enter your email"
                                defaultValue="admin@example.com"
                            />
                            <Input label="Phone" placeholder="Enter your phone" defaultValue="01712345678" />
                            <div className="pt-4">
                                <Button>Save Changes</Button>
                            </div>
                        </div>
                    </div>

                    {/* Supabase Configuration */}
                    <div className="bg-white border border-brand-border rounded-md shadow-card p-6">
                        <h2 className="text-lg font-semibold text-brand-text mb-4 flex items-center gap-2">
                            <Database size={20} />
                            Supabase Configuration
                        </h2>
                        <div className="space-y-4">
                            <Input
                                label="Supabase URL"
                                placeholder="https://your-project.supabase.co"
                                hint="Set VITE_SUPABASE_URL in your .env file"
                            />
                            <Input
                                label="Supabase Anon Key"
                                type="password"
                                placeholder="Your Supabase anon key"
                                hint="Set VITE_SUPABASE_ANON_KEY in your .env file"
                            />
                            <div className="p-4 bg-brand-gray rounded-md border border-brand-border">
                                <p className="text-xs text-brand-muted">
                                    <strong>Note:</strong> Configure environment variables in a <code>.env</code> file at
                                    the root of your project. These values are used to connect to your Supabase backend.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
