import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Code2,
    FileCheck2,
    Clock,
    UserCircle,
    ClipboardCheck,
    Rocket,
    Award
} from 'lucide-react';
import clsx from 'clsx';

export const DashboardLayout = () => {
    const location = useLocation();

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Practice', path: '/practice', icon: Code2 },
        { name: 'Analyze JD', path: '/assessments', icon: FileCheck2 },
        { name: 'History', path: '/resources', icon: Clock },
        { name: 'Test', path: '/prp/07-test', icon: ClipboardCheck },
        { name: 'Ship', path: '/prp/08-ship', icon: Rocket },
        { name: 'Proof', path: '/prp/proof', icon: Award },
        { name: 'Profile', path: '/profile', icon: UserCircle },
    ];

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0 flex flex-col transition-all duration-300">
                <div className="h-16 flex items-center px-6 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">P</span>
                        </div>
                        <span className="font-bold text-xl text-gray-900 tracking-tight">PlacementPrep</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) => clsx(
                                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200',
                                isActive
                                    ? 'bg-indigo-50 text-indigo-700'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            )}
                        >
                            <item.icon className={clsx("w-5 h-5", location.pathname === item.path ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-500")} />
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <div className="bg-indigo-50 rounded-xl p-4">
                        <h4 className="font-semibold text-indigo-900 text-sm mb-1">Upgrade Plan</h4>
                        <p className="text-indigo-600 text-xs mb-3">Get access to premium mock interviews.</p>
                        <button className="w-full py-2 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
                            Upgrade Now
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 flex-shrink-0">
                    <h1 className="text-xl font-bold text-gray-800">
                        {navItems.find(item => location.pathname.startsWith(item.path))?.name || 'Dashboard'}
                    </h1>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                            JD
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
