import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, LayoutGrid, Menu, X } from 'lucide-react';
import { navItems, findModule } from '../nav';

function Dropdown({ item, open, onToggle, onClose, active }) {
    const ref = useRef(null);

    useEffect(() => {
        if (!open) return;
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) onClose();
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [open, onClose]);

    const Icon = item.icon;

    const stateClass = open || active
        ? 'border-secondary bg-white/10 text-white'
        : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white';

    return (
        <div className="relative flex items-center" ref={ref}>
            <NavLink
                to={item.to}
                className={`flex h-[52px] items-center gap-1.5 whitespace-nowrap border-b-2 pl-3.5 pr-1.5 text-[13px] font-semibold transition-colors lg:pl-4 ${stateClass}`}
            >
                {Icon && <Icon className="h-4 w-4 opacity-90" />}
                {item.label}
            </NavLink>
            <button
                onClick={onToggle}
                className={`flex h-[52px] items-center border-b-2 pr-3.5 transition-colors lg:pr-4 ${stateClass}`}
                aria-label={`Toggle ${item.label} menu`}
                aria-expanded={open}
            >
                <ChevronDown className={`h-3.5 w-3.5 opacity-80 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && (
                <div className="absolute left-0 top-full z-50 max-h-[70vh] w-60 animate-pop-in overflow-y-auto overflow-x-hidden rounded-b-xl rounded-tr-xl border border-t-0 border-line bg-white p-1.5 shadow-panel">
                    <p className="px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                        {item.label} modules
                    </p>
                    <NavLink
                        to={item.to}
                        onClick={onClose}
                        className={({ isActive }) =>
                            `mb-1 flex items-center gap-2 rounded-lg border-b border-line px-3 py-2 text-[13px] font-semibold transition-colors ${
                                isActive || active ? 'bg-primary-soft text-primary' : 'text-primary hover:bg-primary-soft'
                            }`
                        }
                    >
                        <LayoutGrid className="h-3.5 w-3.5" />
                        {item.label} overview
                    </NavLink>
                    {item.children.map((child) => (
                        <NavLink
                            key={child.to}
                            to={child.to}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `flex items-center justify-between rounded-lg px-3 py-2 text-[13px] transition-colors ${
                                    isActive
                                        ? 'bg-primary-soft font-semibold text-primary'
                                        : 'text-ink hover:bg-bg hover:text-primary'
                                }`
                            }
                        >
                            {child.label}
                            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-0 transition-opacity" />
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function Navbar() {
    const [openLabel, setOpenLabel] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileExpanded, setMobileExpanded] = useState(null);
    const location = useLocation();
    const activeModule = findModule(location.pathname);

    useEffect(() => {
        setOpenLabel(null);
        setMobileOpen(false);
        setMobileExpanded(null);
    }, [location.pathname]);

    return (
        <>
            <nav className="sticky top-16 z-40 border-b border-white/10 bg-gradient-to-r from-primary via-[#22479b] to-primary shadow-md shadow-primary/10">
                <div className="mx-auto flex max-w-[1600px] items-center px-4 sm:px-6">
                    <button
                        className="-ml-2 flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 lg:hidden"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                    <div className="hidden items-center overflow-x-auto [scrollbar-width:none] lg:flex [&::-webkit-scrollbar]:hidden">
                        {navItems.map((item) =>
                            item.children ? (
                                <Dropdown
                                    key={item.label}
                                    item={item}
                                    active={activeModule?.label === item.label}
                                    open={openLabel === item.label}
                                    onToggle={() => setOpenLabel(openLabel === item.label ? null : item.label)}
                                    onClose={() => setOpenLabel(null)}
                                />
                            ) : (
                                <NavLink
                                    key={item.label}
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `flex h-[52px] items-center gap-1.5 whitespace-nowrap border-b-2 px-4 text-[13px] font-semibold transition-colors ${
                                            isActive
                                                ? 'border-secondary bg-white/10 text-white'
                                                : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                                        }`
                                    }
                                >
                                    {item.icon && <item.icon className="h-4 w-4 opacity-90" />}
                                    {item.label}
                                </NavLink>
                            )
                        )}
                    </div>
                    <Link
                        to="/dashboard"
                        className="ml-auto hidden items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-[11px] font-medium text-blue-100 transition-colors hover:bg-white/20 lg:flex"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Academic year 2026–27
                    </Link>
                </div>

                {mobileOpen && (
                    <div className="max-h-[70vh] animate-fade-in overflow-y-auto border-t border-white/10 bg-primary-dark/95 lg:hidden">
                        {navItems.map((item) => (
                            <div key={item.label}>
                                {item.children ? (
                                    <>
                                        <div
                                            className={`flex items-center justify-between ${
                                                activeModule?.label === item.label
                                                    ? 'bg-white/10 text-white'
                                                    : 'text-slate-300'
                                            }`}
                                        >
                                            <NavLink
                                                to={item.to}
                                                className="flex flex-1 items-center gap-2.5 px-5 py-3 text-sm font-medium transition-colors hover:text-white"
                                            >
                                                {item.icon && <item.icon className="h-4 w-4" />}
                                                {item.label}
                                            </NavLink>
                                            <button
                                                onClick={() =>
                                                    setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                                                }
                                                className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-white/5 hover:text-white"
                                                aria-label={`Toggle ${item.label} menu`}
                                                aria-expanded={mobileExpanded === item.label}
                                            >
                                                <ChevronDown
                                                    className={`h-4 w-4 transition-transform duration-200 ${
                                                        mobileExpanded === item.label ? 'rotate-180' : ''
                                                    }`}
                                                />
                                            </button>
                                        </div>
                                        {mobileExpanded === item.label && (
                                            <div className="animate-fade-in border-l-2 border-secondary/60 bg-black/20 py-1">
                                                <NavLink
                                                    to={item.to}
                                                    className={({ isActive }) =>
                                                        `flex items-center gap-2 py-2.5 pl-8 pr-4 text-[13px] font-semibold transition-colors ${
                                                            isActive ? 'bg-white/10 text-white' : 'text-blue-200 hover:text-white'
                                                        }`
                                                    }
                                                >
                                                    <LayoutGrid className="h-3.5 w-3.5" />
                                                    {item.label} overview
                                                </NavLink>
                                                {item.children.map((child) => (
                                                    <NavLink
                                                        key={child.to}
                                                        to={child.to}
                                                        className={({ isActive }) =>
                                                            `block py-2.5 pl-11 pr-4 text-[13px] transition-colors ${
                                                                isActive
                                                                    ? 'bg-white/10 font-semibold text-white'
                                                                    : 'text-slate-300 hover:text-white'
                                                            }`
                                                        }
                                                    >
                                                        {child.label}
                                                    </NavLink>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <NavLink
                                        to={item.to}
                                        className={({ isActive }) =>
                                            `flex items-center gap-2.5 px-5 py-3 text-sm font-medium transition-colors ${
                                                isActive
                                                    ? 'border-l-2 border-secondary bg-white/10 text-white'
                                                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                            }`
                                        }
                                    >
                                        {item.icon && <item.icon className="h-4 w-4" />}
                                        {item.label}
                                    </NavLink>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </nav>

            {mobileOpen && (
                <div
                    className="fixed inset-0 z-30 animate-fade-in bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}
        </>
    );
}
