import { ChevronRight, Construction, Home, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';
import { findModule, navItems } from '../nav';
import { PageHeader, StatCards, FilterBar, DataTable, FormCard } from './ui';

function findParent(path) {
    for (const item of navItems) {
        if (item.children?.some((c) => c.to === path)) return item;
    }
    return null;
}

export default function ModuleView({ path = '', config }) {
    const navItem = findModule(path);
    const parent = findParent(path);
    const title = config?.title || navItem?.label || 'Module';

    const breadcrumb = (
        <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted" aria-label="Breadcrumb">
            <Link to="/dashboard" className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 transition-colors hover:bg-white hover:text-primary">
                <Home className="h-3.5 w-3.5" />
                Home
            </Link>
            {parent && (
                <>
                    <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 shadow-sm">
                        {parent.icon && <parent.icon className="h-3.5 w-3.5 text-primary" />}
                        {parent.label}
                    </span>
                </>
            )}
            <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary-soft px-2 py-1 font-semibold text-primary">
                <LayoutGrid className="h-3.5 w-3.5" />
                {title}
            </span>
        </nav>
    );

    if (!config) {
        return (
            <div className="animate-fade-up">
                {breadcrumb}
                <div className="surface relative mx-auto mt-8 max-w-xl overflow-hidden p-10 text-center sm:p-14">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary-soft to-transparent" />
                    <div className="relative">
                        <div className="icon-tile mx-auto mb-5 h-16 w-16 bg-primary-soft text-primary ring-4 ring-primary-soft/60">
                            <Construction className="h-7 w-7" />
                        </div>
                        <span className="soft-badge mb-3 border-amber-200 bg-amber-50 text-amber-700">Coming soon</span>
                        <h2 className="text-xl font-bold tracking-tight text-ink">{title}</h2>
                        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
                            This module is being set up. In the meantime, explore the other tools available in the navigation.
                        </p>
                        <Link to="/dashboard" className="btn-primary mt-7">
                            Back to dashboard
                            <ChevronRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            {breadcrumb}
            <PageHeader title={config.title} subtitle={config.subtitle} actionLabel={config.actionLabel} />
            <StatCards stats={config.stats} />
            {config.type === 'form' ? (
                <FormCard fields={config.fields || []} />
            ) : (
                <>
                    <FilterBar
                        searchPlaceholder={config.searchPlaceholder || `Search ${title.toLowerCase()}…`}
                        filters={config.filters || []}
                    />
                    <DataTable
                        columns={config.columns || []}
                        rows={config.rows || []}
                        total={config.total ?? Math.max((config.rows?.length || 0) * 8, config.rows?.length || 0)}
                    />
                </>
            )}
        </div>
    );
}
