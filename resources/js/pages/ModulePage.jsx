import { useAuth } from '../auth';
import { findModule } from '../nav';
import { modulePages } from '../data/modulePages';
import { PageHeader, StatCards, FilterBar, DataTable, FormCard } from '../components/ui';

export default function ModulePage({ path }) {
    const { user } = useAuth();
    const config = modulePages[path];
    const navItem = findModule(path);
    const title = config?.title || navItem?.label || 'Module';

    if (!config) {
        return (
            <div className="bg-white rounded-xl border border-line shadow-sm p-8 text-center">
                <h2 className="text-xl font-bold text-ink">{title}</h2>
                <p className="text-sm text-muted mt-2">This page is coming soon.</p>
            </div>
        );
    }

    return (
        <div>
            <PageHeader title={config.title} subtitle={config.subtitle} actionLabel={config.actionLabel} />
            <StatCards stats={config.stats} />
            {config.type === 'form' ? (
                <FormCard fields={config.fields || []} />
            ) : (
                <>
                    <FilterBar
                        searchPlaceholder={config.searchPlaceholder || 'Search...'}
                        filters={config.filters || []}
                    />
                    <DataTable
                        columns={config.columns || []}
                        rows={config.rows || []}
                        total={config.total ?? (config.rows?.length || 0) * 20}
                    />
                </>
            )}
            <p className="text-xs text-muted mt-4">
                Signed in as {user?.name} (@{user?.username}) · Sample data — backend integration pending
            </p>
        </div>
    );
}
