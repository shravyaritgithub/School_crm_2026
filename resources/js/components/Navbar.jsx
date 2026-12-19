import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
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

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={onToggle}
                className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                    open || active
                        ? 'text-white bg-white/10 border-secondary'
                        : 'text-slate-300 hover:text-white hover:bg-white/5 border-transparent'
                }`}
            >
                {item.label}
                <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && (
                <div className="absolute left-0 top-full z-50 min-w-56 py-2 bg-white rounded-b-lg shadow-xl border border-line max-h-[70vh] overflow-y-auto">
                    {item.children.map((child) => (
                        <NavLink
                            key={child.to}
                            to={child.to}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `block px-4 py-2 text-sm transition-colors ${
                                    isActive
                                        ? 'bg-primary/5 text-primary font-medium'
                                        : 'text-ink hover:bg-slate-50'
                                }`
                            }
                        >
                            {child.label}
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
            <nav className="sticky top-16 z-40 bg-primary shadow-md">
                <div className="max-w-[1600px] mx-auto px-4 flex items-center">
                    <button
                        className="lg:hidden p-2 -ml-2 text-white"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                    <div className="hidden lg:flex items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {navItems.map((item) =>
                            item.children ? (
                                <Dropdown
                                    key={item.label}
                                    item={item}
                                    active={activeModule?.label === item.label}
                                    open={openLabel === item.label}
                                    onToggle={() =>
                                        setOpenLabel(openLabel === item.label ? null : item.label)
                                    }
                                    onClose={() => setOpenLabel(null)}
                                />
                            ) : (
                                <NavLink
                                    key={item.label}
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                                            isActive
                                                ? 'text-white bg-white/15 border-b-2 border-secondary'
                                                : 'text-slate-300 hover:text-white hover:bg-white/5'
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            )
                        )}
                    </div>
                </div>

                {mobileOpen && (
                    <div className="lg:hidden bg-primary-dark border-t border-white/10 max-h-[70vh] overflow-y-auto">
                        {navItems.map((item) => (
                            <div key={item.label}>
                                {item.children ? (
                                    <>
                                        <button
                                            onClick={() =>
                                                setMobileExpanded(
                                                    mobileExpanded === item.label ? null : item.label
                                                )
                                            }
                                            className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium ${
                                                activeModule?.label === item.label
                                                    ? 'text-white bg-white/10'
                                                    : 'text-slate-300'
                                            }`}
                                        >
                                            <span className="flex items-center gap-2">
                                                <item.icon className="w-4 h-4" />
                                                {item.label}
                                            </span>
                                            <ChevronDown
                                                className={`w-4 h-4 transition-transform ${
                                                    mobileExpanded === item.label ? 'rotate-180' : ''
                                                }`}
                                            />
                                        </button>
                                        {mobileExpanded === item.label && (
                                            <div className="bg-black/20">
                                                {item.children.map((child) => (
                                                    <NavLink
                                                        key={child.to}
                                                        to={child.to}
                                                        className={({ isActive }) =>
                                                            `block pl-11 pr-4 py-2.5 text-sm ${
                                                                isActive
                                                                    ? 'text-white bg-white/10'
                                                                    : 'text-slate-300'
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
                                            `flex items-center gap-2 px-4 py-3 text-sm font-medium ${
                                                isActive
                                                    ? 'text-white bg-white/15 border-l-2 border-secondary'
                                                    : 'text-slate-300'
                                            }`
                                        }
                                    >
                                        <item.icon className="w-4 h-4" />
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
                    className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}
        </>
    );
}
