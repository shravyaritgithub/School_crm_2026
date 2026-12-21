import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Eye, Filter, Inbox, Info, Pencil, Plus, Search, Trash2, Upload } from 'lucide-react';

export function PageHeader({ title, subtitle, actionLabel, actionIcon: ActionIcon = Plus, onAction }) {
    return (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="animate-fade-up">
                <div className="mb-2 flex items-center gap-2">
                    <span className="h-5 w-1 rounded-full bg-gradient-to-b from-secondary to-primary" />
                    <span className="eyebrow">Workspace</span>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-[28px]">{title}</h2>
                {subtitle && <p className="section-subtitle">{subtitle}</p>}
            </div>
            {actionLabel && (
                <button onClick={onAction} className="btn-primary shrink-0">
                    <ActionIcon className="h-4 w-4" />
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

const STAT_STYLES = [
    { icon: 'bg-blue-50 text-primary ring-blue-100', dot: 'bg-primary' },
    { icon: 'bg-emerald-50 text-emerald-600 ring-emerald-100', dot: 'bg-emerald-500' },
    { icon: 'bg-violet-50 text-violet-600 ring-violet-100', dot: 'bg-violet-500' },
    { icon: 'bg-amber-50 text-amber-600 ring-amber-100', dot: 'bg-amber-500' },
    { icon: 'bg-rose-50 text-rose-600 ring-rose-100', dot: 'bg-rose-500' },
    { icon: 'bg-cyan-50 text-cyan-700 ring-cyan-100', dot: 'bg-cyan-500' },
    { icon: 'bg-orange-50 text-orange-600 ring-orange-100', dot: 'bg-orange-500' },
    { icon: 'bg-indigo-50 text-indigo-600 ring-indigo-100', dot: 'bg-indigo-500' },
];

export function StatCards({ stats }) {
    if (!stats?.length) return null;
    return (
        <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((s, i) => {
                const style = STAT_STYLES[i % STAT_STYLES.length];
                const Icon = s.icon;
                return (
                    <div key={s.label} className="surface surface-hover animate-fade-up overflow-hidden p-4 sm:p-5" style={{ animationDelay: `${i * 60}ms` }}>
                        <div className="flex items-center gap-4">
                            <div className={`icon-tile h-11 w-11 ring-4 ${style.icon}`}>
                                {Icon ? <Icon className="h-5 w-5" /> : <span className={`h-2 w-2 rounded-full ${style.dot}`} />}
                            </div>
                            <div className="min-w-0">
                                <p className="text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">{s.value}</p>
                                <p className="mt-1 truncate text-xs font-medium text-muted">{s.label}</p>
                            </div>
                        </div>
                        <div className={`mt-4 h-0.5 w-10 rounded-full opacity-70 ${style.dot}`} />
                    </div>
                );
            })}
        </div>
    );
}

const BADGE_COLORS = {
    green: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    red: 'border-red-200 bg-red-50 text-red-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
    blue: 'border-blue-200 bg-blue-50 text-primary',
    slate: 'border-slate-200 bg-slate-100 text-slate-600',
    violet: 'border-violet-200 bg-violet-50 text-violet-700',
};

export function Badge({ tone = 'slate', children }) {
    return <span className={`soft-badge ${BADGE_COLORS[tone] || BADGE_COLORS.slate}`}>{children}</span>;
}

export function FilterBar({ searchPlaceholder = 'Search...', filters = [] }) {
    return (
        <div className="surface mb-4 animate-fade-up p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="group relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted transition-colors group-focus-within:text-primary" />
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        className="field-input pl-10"
                    />
                </div>
                {filters.map((f) => (
                    <div className="relative min-w-[160px] flex-1 lg:max-w-44" key={f.label}>
                        <select
                            className="field-input cursor-pointer appearance-none pr-9"
                            defaultValue=""
                            aria-label={f.label}
                        >
                            <option value="">{f.label}</option>
                            {f.options.map((o) => (
                                <option key={o} value={o}>{o}</option>
                            ))}
                        </select>
                        <ChevronDownIcon />
                    </div>
                ))}
                <div className="flex shrink-0 items-center gap-2">
                    <button className="btn-soft flex-1 lg:flex-none">
                        <Filter className="h-4 w-4" />
                        <span>Filter</span>
                    </button>
                    <button className="btn-quiet flex-1 lg:flex-none">
                        <Download className="h-4 w-4" />
                        <span>Export</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

function ChevronDownIcon() {
    return (
        <svg
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m6 9 6 6 6-6" />
        </svg>
    );
}

const ACTION_ICONS = { view: Eye, edit: Pencil, delete: Trash2 };
const ACTION_STYLES = {
    view: 'hover:bg-primary/10 hover:text-primary',
    edit: 'hover:bg-emerald-50 hover:text-emerald-600',
    delete: 'hover:bg-rose-50 hover:text-rose-600',
};

export function DataTable({ columns, rows, total, pageSize = 10 }) {
    const [page, setPage] = useState(1);
    const totalCount = total ?? rows.length;
    const pages = Math.max(1, Math.ceil(totalCount / pageSize));
    const safePage = Math.min(page, pages);
    const from = totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
    const to = Math.min(safePage * pageSize, totalCount);

    return (
        <div className="surface animate-fade-up overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-line bg-bg/70">
                            {columns.map((c) => (
                                <th key={c.key} className={`whitespace-nowrap px-4 py-3.5 text-left text-[11px] font-bold uppercase tracking-[0.1em] text-muted ${c.className || ''}`}>
                                    {c.label}
                                </th>
                            ))}
                            <th className="whitespace-nowrap px-4 py-3.5 text-right text-[11px] font-bold uppercase tracking-[0.1em] text-muted">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line/80">
                        {rows.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + 1} className="px-4 py-16 text-center">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="icon-tile h-14 w-14 bg-primary-soft text-primary">
                                            <Inbox className="h-6 w-6" />
                                        </div>
                                        <p className="mt-1 text-sm font-semibold text-ink">No records found</p>
                                        <p className="text-xs text-muted">Try adjusting your filters or add a new record.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, i) => (
                                <tr key={row.id ?? i} className="group transition-colors hover:bg-primary/[0.025]">
                                    {columns.map((c) => (
                                        <td key={c.key} className="whitespace-nowrap px-4 py-3.5 text-ink">
                                            {c.badge ? (
                                                <Badge tone={c.badge[row[c.key]] || 'slate'}>{row[c.key]}</Badge>
                                            ) : c.editable ? (
                                                <input
                                                    type={c.inputType || 'number'}
                                                    defaultValue={row[c.key]}
                                                    className="w-20 rounded-lg border border-line px-2 py-1.5 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                                                />
                                            ) : (
                                                <span className={c.key === 'name' || c.key === 'title' ? 'font-semibold text-ink' : 'text-muted'}>
                                                    {row[c.key] ?? <span className="text-muted/60">—</span>}
                                                </span>
                                            )}
                                        </td>
                                    ))}
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center justify-end gap-1 opacity-70 transition-opacity group-hover:opacity-100">
                                            {(row.actions || ['view', 'edit', 'delete']).map((a) => {
                                                const Icon = ACTION_ICONS[a];
                                                if (!Icon) return null;
                                                return (
                                                    <button
                                                        key={a}
                                                        className={`icon-tile h-8 w-8 text-muted transition-colors ${ACTION_STYLES[a] || 'hover:bg-primary/10 hover:text-primary'}`}
                                                        title={a.charAt(0).toUpperCase() + a.slice(1)}
                                                    >
                                                        <Icon className="h-4 w-4" />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            <div className="flex flex-col items-center justify-between gap-3 border-t border-line bg-bg/50 px-4 py-3.5 sm:flex-row">
                <p className="text-xs text-muted">
                    Showing <span className="font-semibold text-ink">{from}</span> to <span className="font-semibold text-ink">{to}</span> of <span className="font-semibold text-ink">{totalCount}</span> entries
                </p>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={safePage === 1}
                        className="btn h-8 gap-1 rounded-lg border border-line bg-white px-2.5 text-xs text-muted hover:border-primary/30 hover:text-primary disabled:opacity-40"
                    >
                        <ChevronLeft className="h-3.5 w-3.5" /> Prev
                    </button>
                    {Array.from({ length: Math.min(5, pages) }, (_, i) => {
                        const start = Math.max(1, Math.min(pages - 4, safePage - 2));
                        const p = start + i;
                        if (p > pages) return null;
                        return (
                            <button
                                key={p}
                                onClick={() => setPage(p)}
                                className={`h-8 min-w-8 rounded-lg border px-2 text-xs font-semibold transition-colors ${
                                    p === safePage
                                        ? 'border-primary bg-primary text-white shadow-sm'
                                        : 'border-line bg-white text-muted hover:border-primary/30 hover:text-primary'
                                }`}
                            >
                                {p}
                            </button>
                        );
                    })}
                    <button
                        onClick={() => setPage((p) => Math.min(pages, p + 1))}
                        disabled={safePage === pages}
                        className="btn h-8 gap-1 rounded-lg border border-line bg-white px-2.5 text-xs text-muted hover:border-primary/30 hover:text-primary disabled:opacity-40"
                    >
                        Next <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export function FormCard({ fields, onSubmit }) {
    return (
        <form
            className="surface animate-fade-up overflow-hidden"
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit?.(e);
            }}
        >
            <div className="flex items-center gap-3 border-b border-line bg-gradient-to-r from-primary-soft to-white px-6 py-4">
                <div className="icon-tile h-9 w-9 bg-white text-primary ring-1 ring-primary/10">
                    <Info className="h-4 w-4" />
                </div>
                <div>
                    <h3 className="section-title">Record details</h3>
                    <p className="text-xs text-muted">Fields marked with <span className="font-semibold text-rose-500">*</span> are required.</p>
                </div>
            </div>
            <div className="p-6">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {fields.map((f) => (
                        <div key={f.name} className={f.span === 'full' || f.type === 'textarea' || f.type === 'file' ? 'md:col-span-2' : ''}>
                            <label className="field-label">
                                {f.label}
                                {f.required && <span className="ml-0.5 text-rose-500">*</span>}
                            </label>
                            {f.type === 'select' ? (
                                <select name={f.name} required={f.required} className="field-input cursor-pointer" defaultValue="">
                                    <option value="" disabled>Select {f.label.toLowerCase()}</option>
                                    {(f.options || []).map((o) => (
                                        <option key={o} value={o}>{o}</option>
                                    ))}
                                </select>
                            ) : f.type === 'textarea' ? (
                                <textarea
                                    name={f.name}
                                    rows={4}
                                    placeholder={f.placeholder || `Enter ${f.label.toLowerCase()}`}
                                    className="field-input resize-y"
                                />
                            ) : f.type === 'file' ? (
                                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line bg-bg/60 px-4 py-3 transition-colors hover:border-primary/40 hover:bg-primary-soft/50">
                                    <input type="file" name={f.name} className="sr-only" />
                                    <span className="icon-tile h-9 w-9 bg-white text-primary ring-1 ring-line">
                                        <Upload className="h-4 w-4" />
                                    </span>
                                    <span className="text-sm text-muted">
                                        <span className="font-semibold text-primary">Choose a file</span> or drag it here
                                    </span>
                                </label>
                            ) : (
                                <input
                                    type={f.type || 'text'}
                                    name={f.name}
                                    required={f.required}
                                    placeholder={f.placeholder || `Enter ${f.label.toLowerCase()}`}
                                    className="field-input"
                                />
                            )}
                            {f.hint && <p className="mt-1.5 text-xs text-muted">{f.hint}</p>}
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-3 border-t border-line bg-bg/50 px-6 py-4">
                <button type="submit" className="btn-primary">Save changes</button>
                <button type="button" className="btn-quiet">Cancel</button>
            </div>
        </form>
    );
}
