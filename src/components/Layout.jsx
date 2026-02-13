import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePlanner } from '../context/PlannerContext';
import { LayoutDashboard, CheckSquare, Clock, StickyNote, Sun, Moon, GraduationCap } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const NavItem = ({ to, icon: Icon, label }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={twMerge(clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group font-medium relative overflow-hidden",
                isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 translate-x-1"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-indigo-600 dark:hover:text-indigo-400"
            ))}
        >
            <Icon size={20} className={clsx("transition-transform duration-300", isActive ? "scale-110" : "group-hover:scale-110")} />
            <span>{label}</span>
            {isActive && <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/20 rounded-l"></div>}
        </Link>
    );
};

const Layout = ({ children }) => {
    const { theme, toggleTheme } = usePlanner();

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">

            {/* Sidebar Navigation (Desktop) */}
            <aside className="fixed inset-y-0 left-0 w-72 bg-white/80 dark:bg-slate-900/90 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col shadow-2xl shadow-indigo-500/5 z-20">
                <div className="p-8 border-b border-slate-100 dark:border-slate-800/50">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="bg-gradient-to-tr from-indigo-600 to-violet-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-300">
                            <GraduationCap size={28} className="text-white" />
                        </div>
                        <div>
                            <h1 className="font-bold text-xl tracking-tight text-slate-900 dark:text-white leading-none">Smart<span className="text-indigo-600">Planer</span></h1>
                            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Student Pro</p>
                        </div>
                    </Link>
                </div>

                <nav className="flex-1 px-6 py-8 space-y-2">
                    <p className="px-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Menu</p>
                    <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
                    <NavItem to="/planner" icon={CheckSquare} label="Planner" />
                    <NavItem to="/timer" icon={Clock} label="Focus Timer" />
                    <NavItem to="/notes" icon={StickyNote} label="Notes" />
                </nav>

                <div className="p-6 border-t border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/50">
                    <div className="flex items-center justify-between bg-white dark:bg-slate-800 p-2 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                        <span className="text-xs font-bold text-slate-500 px-3">Theme</span>
                        <button
                            onClick={toggleTheme}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                        >
                            {theme === 'dark' ? (
                                <><Moon size={16} className="text-indigo-400" /><span className="text-xs font-medium">Dark</span></>
                            ) : (
                                <><Sun size={16} className="text-amber-500" /><span className="text-xs font-medium">Light</span></>
                            )}
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="md:ml-72 min-h-screen">
                {/* Mobile Header */}
                <header className="md:hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 flex justify-between items-center sticky top-0 z-30 shadow-sm">
                    <Link to="/" className="flex items-center gap-2 font-bold text-lg text-slate-900 dark:text-white">
                        <div className="bg-indigo-600 p-1.5 rounded-lg">
                            <GraduationCap className="text-white" size={20} />
                        </div>
                        SmartPlaner
                    </Link>
                    <button onClick={toggleTheme} className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                        {theme === 'dark' ? <Moon size={20} className="text-indigo-400" /> : <Sun size={20} className="text-amber-500" />}
                    </button>
                </header>

                {/* Page Content */}
                <div className="p-5 md:p-10 max-w-7xl mx-auto">
                    {children}
                </div>

                {/* Mobile Bottom Nav */}
                <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 flex justify-around p-3 z-30 pb-safe shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
                    <Link to="/dashboard" className="flex flex-col items-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 active:text-indigo-600">
                        <LayoutDashboard size={22} className="mb-0.5" /> Dashboard
                    </Link>
                    <Link to="/planner" className="flex flex-col items-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 active:text-indigo-600">
                        <CheckSquare size={22} className="mb-0.5" /> Tasks
                    </Link>
                    <Link to="/timer" className="flex flex-col items-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 active:text-indigo-600">
                        <Clock size={22} className="mb-0.5" /> Timer
                    </Link>
                    <Link to="/notes" className="flex flex-col items-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 active:text-indigo-600">
                        <StickyNote size={22} className="mb-0.5" /> Notes
                    </Link>
                </nav>
            </main>
        </div>
    );
};

export default Layout;
