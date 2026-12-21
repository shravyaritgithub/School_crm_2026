import { useEffect, useRef, useState } from 'react';
import { Bell, ChevronDown, GraduationCap, LogOut, Mail, Search } from 'lucide-react';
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
        <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="icon-tile h-10 w-10 bg-gradient-to-br from-primary to-[#2f65c4] text-white shadow-md shadow-primary/20">
                        <GraduationCap className="h-5 w-5" />
                    </div>
                    <div className="hidden min-w-0 sm:block">
                        <h1 className="truncate text-[15px] font-bold leading-tight tracking-tight text-ink">Sunrise Public School</h1>
                        <p className="truncate text-[11px] font-medium uppercase tracking-[0.1em] text-muted">School Management</p>
                    </div>
                </div>

                <div className="mx-auto w-full max-w-xl">
                    <div className="group relative">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted transition-colors group-focus-within:text-primary" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && query.trim()) {
                                    window.location.href = `/students?search=${encodeURIComponent(query.trim())}`;
                                }
                            }}
                            placeholder="Search students, teachers, fees…"
                            className="h-10 w-full rounded-xl border border-line bg-bg/70 pl-10 pr-4 text-sm text-ink outline-none transition-all placeholder:text-muted/70 hover:border-slate-300 focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
                        />
                        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-line bg-white px-1.5 py-0.5 font-sans text-[10px] font-semibold text-muted sm:block">
                            ↵
                        </kbd>
                    </div>
                </div>

                <div className="flex items-center gap-0.5 sm:gap-1.5">
                    <button
                        className="icon-tile relative h-9 w-9 text-muted transition-colors hover:bg-primary-soft hover:text-primary"
                        aria-label="Notifications"
                        title="Notifications"
                    >
                        <Bell className="h-[18px] w-[18px]" />
                        <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
                    </button>
                    <button
                        className="icon-tile relative h-9 w-9 text-muted transition-colors hover:bg-primary-soft hover:text-primary"
                        aria-label="Messages"
                        title="Messages"
                    >
                        <Mail className="h-[18px] w-[18px]" />
                        <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-secondary ring-2 ring-white" />
                    </button>

                    <div className="relative ml-1" ref={profileRef}>
                        <button
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-2 rounded-xl p-1 pr-2 transition-colors hover:bg-bg"
                            aria-expanded={profileOpen}
                        >
                            <span className="icon-tile h-9 w-9 bg-gradient-to-br from-primary to-[#3b6fc7] text-xs font-bold text-white ring-2 ring-white shadow-sm">
                                {initials}
                            </span>
                            <span className="hidden text-left md:block">
                                <span className="block text-sm font-semibold leading-tight text-ink">{user?.name}</span>
                                <span className="block text-[11px] leading-tight text-muted">{ROLE_LABELS[user?.role] || user?.role}</span>
                            </span>
                            <ChevronDown className={`h-4 w-4 text-muted transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 top-full z-50 mt-2 w-60 animate-pop-in overflow-hidden rounded-xl border border-line bg-white shadow-panel">
                                <div className="flex items-center gap-3 border-b border-line bg-bg/50 px-4 py-3">
                                    <span className="icon-tile h-10 w-10 bg-gradient-to-br from-primary to-[#3b6fc7] text-xs font-bold text-white">
                                        {initials}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block truncate text-sm font-semibold text-ink">{user?.name}</span>
                                        <span className="block truncate text-xs text-muted">@{user?.username}</span>
                                    </span>
                                </div>
                                <div className="px-4 py-2.5">
                                    <span className="soft-badge border-primary/15 bg-primary-soft text-primary">
                                        {ROLE_LABELS[user?.role] || user?.role}
                                    </span>
                                </div>
                                <div className="border-t border-line p-1.5">
                                    <button
                                        onClick={logout}
                                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Sign out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
