import { useEffect, useRef, useState } from 'react';
import { Bell, ChevronDown, LogOut, Mail, Search } from 'lucide-react';
import { useAuth } from '../auth';

const ROLE_LABELS = {
    admin: 'School Admin',
    principal: 'Principal',
    teacher: 'Teacher',
    accountant: 'Accountant',
    receptionist: 'Receptionist',
    librarian: 'Librarian',
    transport_manager: 'Transport Manager',
    parent: 'Parent',
};

export default function Header() {
    const { user, logout } = useAuth();
    const [profileOpen, setProfileOpen] = useState(false);
    const [query, setQuery] = useState('');
    const profileRef = useRef(null);

    useEffect(() => {
        if (!profileOpen) return;
        const handler = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [profileOpen]);

    const initials = (user?.name || 'A')
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-line shadow-sm">
            <div className="max-w-[1600px] mx-auto px-4 h-16 flex items-center gap-4">
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
                        <span className="text-white font-bold text-lg">S</span>
                    </div>
                    <div className="min-w-0 hidden sm:block">
                        <h1 className="text-base font-bold text-ink truncate leading-tight">Sunrise Public School</h1>
                        <p className="text-xs text-muted truncate">School Management System</p>
                    </div>
                </div>

                <div className="flex-1 max-w-xl mx-auto">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && query.trim()) {
                                    window.location.href = `/students?search=${encodeURIComponent(query.trim())}`;
                                }
                            }}
                            placeholder="Search students, teachers, fees..."
                            className="w-full pl-9 pr-4 py-2 text-sm bg-bg border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-1 sm:gap-2">
                    <button className="relative p-2 text-muted hover:text-primary rounded-lg hover:bg-bg" aria-label="Notifications">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                    </button>
                    <button className="relative p-2 text-muted hover:text-primary rounded-lg hover:bg-bg" aria-label="Messages">
                        <Mail className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full" />
                    </button>

                    <div className="relative" ref={profileRef}>
                        <button
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-bg"
                        >
                            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold">
                                {initials}
                            </div>
                            <div className="hidden md:block text-left">
                                <p className="text-sm font-medium text-ink leading-tight">{user?.name}</p>
                                <p className="text-xs text-muted leading-tight">{ROLE_LABELS[user?.role] || user?.role}</p>
                            </div>
                            <ChevronDown className={`w-4 h-4 text-muted transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-line py-2 z-50">
                                <div className="px-4 py-2 border-b border-line">
                                    <p className="text-sm font-medium text-ink">{user?.name}</p>
                                    <p className="text-xs text-muted">@{user?.username}</p>
                                </div>
                                <button
                                    onClick={logout}
                                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
