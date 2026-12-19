import { ChevronRight, Construction } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import { findModule, navItems } from '../nav';
import { modulePages } from '../data/modulePages';
import { PageHeader, StatCards, FilterBar, DataTable, FormCard } from '../components/ui';

function findParent(path) {
    for (const item of navItems) {
        if (item.children?.some((c) => c.to === path)) return item;
    }
    return null;
}

export default function ModulePage({ path }) {
    const { user } = useAuth();
    const config = modulePages[path];
    const navItem = findModule(path);
    const parent = findParent(path);
    const title = config?.title || navItem?.label || 'Module';

    const breadcrumb = (
        <nav className="flex items-center gap-1.5 text-xs text-muted mb-4">
            <Link to="/dashboard" className="hover:text-primary transition-colors">Home</Link>
            {parent && (
                <>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span>{parent.label}</span>
                </>
            )}
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-ink font-medium">{title}</span>
        </nav>
    );

    if (!config) {
        return (
            <div>
                {breadcrumb}
                <div className="bg-white rounded-xl border border-line shadow-sm p-12 text-center max-w-lg mx-auto mt-10">
                    <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mx-auto mb-4">
                        <Construction className="w-7 h-7" />
                    </div>
                    <h2 className="text-xl font-bold text-ink">{title}</h2>
                    <p className="text-sm text-muted mt-2">
                        This page is being set up. Check back soon or explore other modules from the navigation.
                    </p>
                    <Link
                        to="/dashboard"
                        className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors"
                    >
                        Back to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div>
            {breadcrumb}
            <PageHeader title={config.title} subtitle={config.subtitle} actionLabel={config.actionLabel} />
            <StatCards stats={config.stats} />
            {config.type === 'form' ? (
                <FormCard fields={config.fields || []} />
            ) : (
                <>
                    <FilterBar
                        searchPlaceholder={config.searchPlaceholder || `Search ${title.toLowerCase()}...`}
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
