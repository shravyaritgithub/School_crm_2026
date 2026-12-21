import './react-refresh';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { AuthProvider, useAuth } from './auth';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ModulePage from './pages/ModulePage';
import { navItems } from './nav';

function LoadingScreen() {
    return (
        <div className="brand-mesh flex min-h-screen flex-col items-center justify-center gap-5 text-white">
            <div className="animate-fade-up flex flex-col items-center gap-4">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-md">
                    <GraduationCap className="h-8 w-8" />
                    <span className="absolute -inset-1 animate-ping rounded-2xl border border-white/20" />
                </div>
                <div className="text-center">
                    <p className="text-lg font-bold tracking-tight">Sunrise Public School</p>
                    <p className="mt-1 text-sm text-blue-200">Loading your workspace…</p>
                </div>
                <div className="h-1 w-40 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-1/2 animate-pulse rounded-full bg-secondary" />
                </div>
            </div>
        </div>
    );
}

function moduleRoutes() {
    const routes = [];
    const seen = new Set();
    const walk = (items) => {
        for (const item of items) {
            if (item.children) {
                const first = item.children[0]?.to;
                if (item.to && first && item.to !== first && !seen.has(item.to)) {
                    seen.add(item.to);
                    routes.push(
                        <Route
                            key={item.to}
                            path={item.to}
                            element={<Navigate to={first} replace />}
                        />
                    );
                }
                walk(item.children);
            } else if (item.to && item.to !== '/dashboard' && !seen.has(item.to)) {
                seen.add(item.to);
                routes.push(
                    <Route
                        key={item.to}
                        path={item.to}
                        element={<ModulePage path={item.to} />}
                    />
                );
            }
        }
    };
    walk(navItems);
    return routes;
}

function ProtectedRoutes() {
    const { user, loading } = useAuth();

    if (loading) return <LoadingScreen />;

    if (!user) return <Navigate to="/login" replace />;

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                {moduleRoutes()}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Route>
        </Routes>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<LoginRoute />} />
                    <Route path="/*" element={<ProtectedRoutes />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

function LoginRoute() {
    const { user, loading } = useAuth();
    if (loading) return <LoadingScreen />;
    if (user) return <Navigate to="/dashboard" replace />;
    return <Login />;
}

const rootElement = document.getElementById('root');

if (rootElement && !rootElement.dataset.reactRoot) {
    rootElement.dataset.reactRoot = 'true';
    createRoot(rootElement).render(<App />);
}
