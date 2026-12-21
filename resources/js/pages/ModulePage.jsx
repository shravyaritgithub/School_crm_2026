import ModuleView from '../components/ModuleView';
import { modulePages } from '../data/modulePages';

export default function ModulePage({ path }) {
    const Page = modulePages[path];

    if (!Page) return <ModuleView path={path} config={null} />;

    return <Page />;
}
