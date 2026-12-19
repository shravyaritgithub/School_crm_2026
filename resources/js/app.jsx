import './react-refresh';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ModulePage from './pages/ModulePage';
import { navItems } from './nav';

function moduleRoutes() {
    const routes = [];
    const walk = (items, parentTitle) => {
        for (const item of items) {
            if (item.children) {
                routes.push(
                    <Route
                        key={item.to}
                        path={item.to}
                        element={<Navigate to={item.children[0].to} replace />}
                    />
                );
                walk(item.children, item.label);
            } else if (item.to && item.to !== '/dashboard') {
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

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-bg">
                <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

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
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-bg">
                <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }
    if (user) return <Navigate to="/dashboard" replace />;
    return <Login />;
}

createRoot(document.getElementById('root')).render(<App />);
