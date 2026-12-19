import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navbar from './Navbar';

export default function Layout() {
    return (
        <div className="min-h-screen bg-bg flex flex-col">
            <Header />
            <Navbar />
            <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 py-6">
                <Outlet />
            </main>
        </div>
    );
}
