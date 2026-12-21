import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navbar from './Navbar';

export default function Layout() {
    return (
        <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-bg">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-primary/[0.035] to-transparent" />
            <Header />
            <Navbar />
            <main className="relative mx-auto w-full max-w-[1600px] flex-1 animate-fade-up px-4 py-6 sm:px-6 sm:py-8">
                <Outlet />
            </main>
            <footer className="border-t border-line/80 py-5 text-center text-xs text-muted">
                © {new Date().getFullYear()} Sunrise Public School · School Management System
            </footer>
        </div>
    );
}
