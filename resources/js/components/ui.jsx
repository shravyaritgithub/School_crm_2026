import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Eye, Filter, Pencil, Plus, Search, Trash2, Inbox } from 'lucide-react';

export function PageHeader({ title, subtitle, actionLabel, actionIcon: ActionIcon = Plus, onAction }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
                <h2 className="text-2xl font-bold text-ink tracking-tight">{title}</h2>
                {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
            </div>
            {actionLabel && (
                <button
                    onClick={onAction}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-lg transition-colors shadow-sm shrink-0"
                >
                    <ActionIcon className="w-4 h-4" />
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
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((s, i) => {
                const style = STAT_STYLES[i % STAT_STYLES.length];
                const Icon = s.icon;
                return (
                    <div key={s.label} className="bg-white rounded-xl border border-line shadow-sm p-4 sm:p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ring-4 ${style.icon}`}>
                            {Icon ? <Icon className="w-5 h-5" /> : <span className={`w-2 h-2 rounded-full ${style.dot}`} />}
                        </div>
                        <div className="min-w-0">
                            <p className="text-xl font-bold text-ink leading-tight">{s.value}</p>
                            <p className="text-xs text-muted mt-0.5 truncate">{s.label}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

const BADGE_COLORS = {
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    red: 'bg-red-50 text-red-700 border-red-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    blue: 'bg-blue-50 text-primary border-blue-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
    violet: 'bg-violet-50 text-violet-700 border-violet-200',
};

export function Badge({ tone = 'slate', children }) {
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${BADGE_COLORS[tone]}`}>
            {children}
        </span>
    );
}

export function FilterBar({ searchPlaceholder = 'Search...', filters = [] }) {
    return (
        <div className="bg-white rounded-xl border border-line shadow-sm p-4 mb-4">
            <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        className="w-full pl-9 pr-4 py-2.5 text-sm bg-bg/60 border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
                    />
                </div>
                {filters.map((f) => (
                    <select
                        key={f.label}
                        className="px-3 py-2.5 text-sm bg-white border border-line rounded-lg text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary md:w-44"
                        defaultValue=""
                    >
                        <option value="">{f.label}</option>
                        {f.options.map((o) => (
                            <option key={o} value={o}>{o}</option>
                        ))}
                    </select>
                ))}
                <div className="flex items-center gap-2">
                    <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-primary border border-primary/20 bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors">
                        <Filter className="w-4 h-4" />
                        <span className="hidden sm:inline">Filter</span>
                    </button>
                    <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-muted border border-line rounded-lg hover:bg-bg transition-colors">
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Export</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

const ACTION_ICONS = { view: Eye, edit: Pencil, delete: Trash2 };
const ACTION_STYLES = {
    view: 'hover:text-primary hover:bg-primary/5',
    edit: 'hover:text-emerald-600 hover:bg-emerald-50',
    delete: 'hover:text-red-600 hover:bg-red-50',
};

export function DataTable({ columns, rows, total, pageSize = 10 }) {
    const [page, setPage] = useState(1);
    const totalCount = total ?? rows.length;
    const pages = Math.max(1, Math.ceil(totalCount / pageSize));
    const safePage = Math.min(page, pages);
    const from = totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
    const to = Math.min(safePage * pageSize, totalCount);

    return (
        <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-bg/80 border-b border-line">
                            {columns.map((c) => (
                                <th key={c.key} className={`px-4 py-3.5 text-left text-xs font-semibold text-muted uppercase tracking-wide whitespace-nowrap ${c.className || ''}`}>
                                    {c.label}
                                </th>
                            ))}
                            <th className="px-4 py-3.5 text-right text-xs font-semibold text-muted uppercase tracking-wide">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                        {rows.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + 1} className="px-4 py-16 text-center">
                                    <div className="flex flex-col items-center gap-2 text-muted">
                                        <div className="w-12 h-12 rounded-full bg-bg flex items-center justify-center">
                                            <Inbox className="w-5 h-5" />
                                        </div>
                                        <p className="text-sm font-medium text-ink">No records found</p>
                                        <p className="text-xs">Try adjusting your filters or add a new record.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, i) => (
                                <tr key={row.id ?? i} className="hover:bg-primary/[0.02] transition-colors">
                                    {columns.map((c) => (
                                        <td key={c.key} className="px-4 py-3.5 text-ink whitespace-nowrap">
                                            {c.badge ? (
                                                <Badge tone={c.badge[row[c.key]] || 'slate'}>{row[c.key]}</Badge>
                                            ) : c.editable ? (
                                                <input
                                                    type={c.inputType || 'number'}
                                                    defaultValue={row[c.key]}
                                                    className="w-20 px-2 py-1.5 text-sm border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                                />
                                            ) : (
                                                <span className={c.key === 'name' || c.key === 'title' ? 'font-medium text-ink' : ''}>
                                                    {row[c.key] ?? <span className="text-muted">—</span>}
                                                </span>
                                            )}
                                        </td>
                                    ))}
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center justify-end gap-1">
                                            {(row.actions || ['view', 'edit', 'delete']).map((a) => {
                                                const Icon = ACTION_ICONS[a];
                                                if (!Icon) return null;
                                                return (
                                                    <button
                                                        key={a}
                                                        className={`p-1.5 text-muted rounded-md transition-colors ${ACTION_STYLES[a] || 'hover:text-primary hover:bg-primary/5'}`}
                                                        title={a.charAt(0).toUpperCase() + a.slice(1)}
                                                    >
                                                        <Icon className="w-4 h-4" />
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
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3.5 border-t border-line bg-bg/40">
                <p className="text-xs text-muted">
                    Showing <span className="font-medium text-ink">{from}</span> to <span className="font-medium text-ink">{to}</span> of <span className="font-medium text-ink">{totalCount}</span> entries
                </p>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={safePage === 1}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-line bg-white text-xs text-muted hover:text-primary disabled:opacity-40 disabled:hover:text-muted transition-colors"
                    >
                        <ChevronLeft className="w-3.5 h-3.5" /> Prev
                    </button>
                    {Array.from({ length: Math.min(5, pages) }, (_, i) => {
                        const start = Math.max(1, Math.min(pages - 4, safePage - 2));
                        const p = start + i;
                        if (p > pages) return null;
                        return (
                            <button
                                key={p}
                                onClick={() => setPage(p)}
                                className={`min-w-8 h-8 px-2 text-xs rounded-md border transition-colors ${
                                    p === safePage
                                        ? 'bg-primary text-white border-primary shadow-sm'
                                        : 'bg-white text-muted border-line hover:text-primary hover:border-primary/30'
                                }`}
                            >
                                {p}
                            </button>
                        );
                    })}
                    <button
                        onClick={() => setPage((p) => Math.min(pages, p + 1))}
                        disabled={safePage === pages}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-line bg-white text-xs text-muted hover:text-primary disabled:opacity-40 disabled:hover:text-muted transition-colors"
                    >
                        Next <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}

const inputCls = 'w-full px-3 py-2.5 text-sm border border-line rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow';

export function FormCard({ fields, onSubmit }) {
    return (
        <form
            className="bg-white rounded-xl border border-line shadow-sm overflow-hidden"
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit?.(e);
            }}
        >
            <div className="px-6 py-4 border-b border-line bg-bg/40">
                <h3 className="text-sm font-semibold text-ink">Details</h3>
                <p className="text-xs text-muted mt-0.5">Fill in the information below. Fields marked with * are required.</p>
            </div>
            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {fields.map((f) => (
                        <div key={f.name} className={f.span === 'full' || f.type === 'textarea' ? 'md:col-span-2' : ''}>
                            <label className="block text-sm font-medium text-ink mb-1.5">
                                {f.label}
                                {f.required && <span className="text-red-500 ml-0.5">*</span>}
                            </label>
                            {f.type === 'select' ? (
                                <select name={f.name} required={f.required} className={inputCls} defaultValue="">
                                    <option value="" disabled>Select {f.label.toLowerCase()}</option>
                                    {(f.options || []).map((o) => (
                                        <option key={o} value={o}>{o}</option>
                                    ))}
                                </select>
                            ) : f.type === 'textarea' ? (
                                <textarea name={f.name} rows={4} placeholder={f.placeholder || `Enter ${f.label.toLowerCase()}`} className={inputCls} />
                            ) : f.type === 'file' ? (
                                <input
                                    type="file"
                                    name={f.name}
                                    className="w-full px-3 py-2 text-sm border border-line rounded-lg bg-white file:mr-3 file:px-3 file:py-1.5 file:rounded-md file:border-0 file:bg-primary/10 file:text-primary file:text-xs file:font-medium hover:file:bg-primary/15"
                                />
                            ) : (
                                <input
                                    type={f.type || 'text'}
                                    name={f.name}
                                    required={f.required}
                                    placeholder={f.placeholder || `Enter ${f.label.toLowerCase()}`}
                                    className={inputCls}
                                />
                            )}
                            {f.hint && <p className="text-xs text-muted mt-1.5">{f.hint}</p>}
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 border-t border-line bg-bg/40">
                <button type="submit" className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition-colors shadow-sm">
                    Save
                </button>
                <button type="button" className="px-5 py-2.5 text-sm font-medium text-muted border border-line rounded-lg hover:bg-bg hover:text-ink transition-colors">
                    Cancel
                </button>
            </div>
        </form>
    );
}
