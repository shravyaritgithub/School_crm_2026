import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Eye, Filter, Pencil, Plus, Search, Trash2 } from 'lucide-react';

export function PageHeader({ title, subtitle, actionLabel, actionIcon: ActionIcon = Plus }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
                <h2 className="text-2xl font-bold text-ink">{title}</h2>
                {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
            </div>
            {actionLabel && (
                <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-lg transition-colors shrink-0">
                    <ActionIcon className="w-4 h-4" />
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

const STAT_COLORS = [
    'bg-blue-50 text-primary',
    'bg-emerald-50 text-emerald-600',
    'bg-violet-50 text-violet-600',
    'bg-amber-50 text-amber-600',
    'bg-rose-50 text-rose-600',
    'bg-cyan-50 text-cyan-600',
    'bg-orange-50 text-orange-600',
    'bg-indigo-50 text-indigo-600',
];

export function StatCards({ stats }) {
    if (!stats?.length) return null;
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((s, i) => (
                <div key={s.label} className="bg-white rounded-xl border border-line shadow-sm p-4 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${STAT_COLORS[i % STAT_COLORS.length]}`}>
                        <s.icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                        <p className="text-lg font-bold text-ink leading-tight">{s.value}</p>
                        <p className="text-xs text-muted truncate">{s.label}</p>
                    </div>
                </div>
            ))}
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
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${BADGE_COLORS[tone]}`}>
            {children}
        </span>
    );
}

export function FilterBar({ searchPlaceholder = 'Search...', filters = [] }) {
    return (
        <div className="flex flex-col md:flex-row gap-3 mb-4">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                    type="text"
                    placeholder={searchPlaceholder}
                    className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-line rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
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
            <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors">
                <Filter className="w-4 h-4" />
                Filters
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-muted border border-line rounded-lg hover:bg-bg transition-colors">
                <Download className="w-4 h-4" />
                Export
            </button>
        </div>
    );
}

const ACTION_ICONS = { view: Eye, edit: Pencil, delete: Trash2 };

export function DataTable({ columns, rows, total = 248, pageSize = 10 }) {
    const [page, setPage] = useState(1);
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);

    return (
        <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-bg border-b border-line">
                            {columns.map((c) => (
                                <th key={c.key} className={`px-4 py-3 text-left text-xs font-semibold text-muted uppercase tracking-wide whitespace-nowrap ${c.className || ''}`}>
                                    {c.label}
                                </th>
                            ))}
                            <th className="px-4 py-3 text-right text-xs font-semibold text-muted uppercase tracking-wide">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                        {rows.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-muted">
                                    No records found.
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, i) => (
                                <tr key={row.id ?? i} className="hover:bg-bg/60 transition-colors">
                                    {columns.map((c) => (
                                        <td key={c.key} className="px-4 py-3 text-ink whitespace-nowrap">
                                            {c.badge ? (
                                                <Badge tone={c.badge[row[c.key]] || 'slate'}>{row[c.key]}</Badge>
                                            ) : c.editable ? (
                                                <input
                                                    type={c.inputType || 'number'}
                                                    defaultValue={row[c.key]}
                                                    className="w-20 px-2 py-1 text-sm border border-line rounded-md focus:outline-none focus:ring-2 focus:ring-primary/30"
                                                />
                                            ) : (
                                                row[c.key]
                                            )}
                                        </td>
                                    ))}
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-end gap-1">
                                            {(row.actions || ['view', 'edit', 'delete']).map((a) => {
                                                const Icon = ACTION_ICONS[a];
                                                if (!Icon) return null;
                                                return (
                                                    <button
                                                        key={a}
                                                        className="p-1.5 text-muted hover:text-primary hover:bg-primary/5 rounded-md transition-colors"
                                                        title={a}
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
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-line bg-bg/50">
                <p className="text-xs text-muted">
                    Showing {from} to {to} of {total} entries
                </p>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="p-1.5 rounded-md border border-line bg-white text-muted hover:text-primary disabled:opacity-40"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    {Array.from({ length: Math.min(5, pages) }, (_, i) => {
                        const p = Math.max(1, Math.min(pages - 4, page - 2)) + i;
                        if (p > pages) return null;
                        return (
                            <button
                                key={p}
                                onClick={() => setPage(p)}
                                className={`min-w-8 h-8 px-2 text-xs rounded-md border ${
                                    p === page
                                        ? 'bg-primary text-white border-primary'
                                        : 'bg-white text-muted border-line hover:text-primary'
                                }`}
                            >
                                {p}
                            </button>
                        );
                    })}
                    <button
                        onClick={() => setPage((p) => Math.min(pages, p + 1))}
                        disabled={page === pages}
                        className="p-1.5 rounded-md border border-line bg-white text-muted hover:text-primary disabled:opacity-40"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

const inputCls = 'w-full px-3 py-2.5 text-sm border border-line rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary';

export function FormCard({ fields, onSubmit }) {
    return (
        <form
            className="bg-white rounded-xl border border-line shadow-sm p-6"
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit?.(e);
            }}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {fields.map((f) => (
                    <div key={f.name} className={f.span === 'full' || f.type === 'textarea' ? 'md:col-span-2' : ''}>
                        <label className="block text-sm font-medium text-ink mb-1.5">
                            {f.label}
                            {f.required && <span className="text-red-500 ml-0.5">*</span>}
                        </label>
                        {f.type === 'select' ? (
                            <select name={f.name} required={f.required} className={inputCls} defaultValue="">
                                <option value="" disabled>Select {f.label}</option>
                                {(f.options || []).map((o) => (
                                    <option key={o} value={o}>{o}</option>
                                ))}
                            </select>
                        ) : f.type === 'textarea' ? (
                            <textarea name={f.name} rows={3} placeholder={f.placeholder} className={inputCls} />
                        ) : (
                            <input
                                type={f.type || 'text'}
                                name={f.name}
                                required={f.required}
                                placeholder={f.placeholder}
                                className={inputCls}
                            />
                        )}
                    </div>
                ))}
            </div>
            <div className="flex items-center gap-3 mt-6 pt-5 border-t border-line">
                <button type="submit" className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-lg transition-colors">
                    Save
                </button>
                <button type="button" className="px-5 py-2.5 text-sm font-medium text-muted border border-line rounded-lg hover:bg-bg transition-colors">
                    Cancel
                </button>
            </div>
        </form>
    );
}
