import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckSquare, Clock, StickyNote, WalletCards } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, color }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:-translate-y-1">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
            <Icon size={24} className="text-white" />
        </div>
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
);

const Home = () => {
    return (
        <div className="max-w-5xl mx-auto pt-10 md:pt-20 text-center space-y-16">

            {/* Hero Section */}
            <div className="space-y-6 animate-in slide-in-from-bottom-8 duration-700">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium text-sm">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    The Ultimate Student Companion
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    Plan Smart. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Study Better.</span> <br />Achieve More.
                </h1>

                <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-balance">
                    Manage your tasks, track study sessions, and keep your notes organized—all in one beautiful, privacy-focused dashboard.
                </p>

                <div className="pt-4">
                    <Link
                        to="/dashboard"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95"
                    >
                        Get Started Now <ArrowRight size={20} />
                    </Link>
                </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 text-left px-4">
                <FeatureCard
                    icon={CheckSquare}
                    title="Task Planner"
                    desc="Organize assignments and exams with a priority-based task manager."
                    color="bg-purple-500"
                />
                <FeatureCard
                    icon={Clock}
                    title="Focus Timer"
                    desc="Boost productivity with a built-in Pomodoro timer for study sessions."
                    color="bg-orange-500"
                />
                <FeatureCard
                    icon={StickyNote}
                    title="Smart Notes"
                    desc="Keep track of ideas and class notes in a clean, organized space."
                    color="bg-green-500"
                />
            </div>

            {/* Quote Section */}
            <div className="py-12 px-4">
                <blockquote className="text-2xl font-serif italic text-gray-500 dark:text-gray-400 max-w-3xl mx-auto border-l-4 border-blue-500 pl-6">
                    "The secret of getting ahead is getting started."
                    <footer className="text-base font-sans font-medium text-gray-400 dark:text-gray-500 mt-2">— Mark Twain</footer>
                </blockquote>
            </div>

        </div>
    );
};

export default Home;
