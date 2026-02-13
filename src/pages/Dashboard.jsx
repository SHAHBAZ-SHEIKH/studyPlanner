import React from 'react';
import { usePlanner } from '../context/PlannerContext';
import { CheckCircle, Clock, ListTodo, AlertCircle } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, color, bg }) => (
    <div className={`p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center gap-4 transition-transform hover:scale-[1.02]`}>
        <div className={`p-3 rounded-xl ${bg}`}>
            <Icon size={24} className={color} />
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
        </div>
    </div>
);

const Dashboard = () => {
    const { tasks, studyTime } = usePlanner();

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    // Format total minutes to H:MM
    const formatTime = (minutes) => {
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return `${h}h ${m}m`;
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h2>
                <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's your study overview.</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={ListTodo}
                    label="Total Tasks"
                    value={totalTasks}
                    color="text-blue-600"
                    bg="bg-blue-50 dark:bg-blue-900/20"
                />
                <StatCard
                    icon={CheckCircle}
                    label="Completed"
                    value={completedTasks}
                    color="text-green-600"
                    bg="bg-green-50 dark:bg-green-900/20"
                />
                <StatCard
                    icon={AlertCircle}
                    label="Pending"
                    value={pendingTasks}
                    color="text-orange-600"
                    bg="bg-orange-50 dark:bg-orange-900/20"
                />
                <StatCard
                    icon={Clock}
                    label="Today's Focus"
                    value={formatTime(studyTime.today)}
                    color="text-purple-600"
                    bg="bg-purple-50 dark:bg-purple-900/20"
                />
            </div>

            {/* Progress Bar */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Task Progress</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Keep up the good work!</p>
                    </div>
                    <span className="text-3xl font-bold text-blue-600">{progress}%</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                    <div
                        className="bg-blue-600 h-4 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>

            {/* Empty State */}
            {totalTasks === 0 && studyTime.total === 0 && (
                <div className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                    <p className="text-gray-500 dark:text-gray-400 text-lg">No data yet. Start adding tasks or studying!</p>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
