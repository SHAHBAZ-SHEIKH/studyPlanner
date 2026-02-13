import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Plus, Trash2, CheckCircle, Circle, Calendar, Edit2, X, Save } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Planner = () => {
    const { tasks, addTask, updateTask, deleteTask, toggleTask } = usePlanner();
    const [filter, setFilter] = useState('all');

    // State for editing
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ title: '', subject: '', date: '', priority: 'Medium' });

    // State for new task
    const [newTask, setNewTask] = useState({ title: '', subject: '', date: '', priority: 'Medium' });
    const [isAdding, setIsAdding] = useState(false);

    const startEdit = (task) => {
        setEditingId(task.id);
        setEditForm({ ...task });
        setIsAdding(false); // Close add form if open
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditForm({ title: '', subject: '', date: '', priority: 'Medium' });
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        if (!editForm.title) return;
        updateTask(editingId, editForm);
        cancelEdit();
    };

    const handleAdd = (e) => {
        e.preventDefault();
        if (!newTask.title) return;
        addTask(newTask);
        setNewTask({ title: '', subject: '', date: '', priority: 'Medium' });
        setIsAdding(false);
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;
        return true;
    });

    const getPriorityClasses = (p) => {
        switch (p) {
            case 'High': return 'text-rose-600 bg-rose-50 dark:bg-rose-900/30 border-rose-100 dark:border-rose-800';
            case 'Medium': return 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 border-amber-100 dark:border-amber-800';
            case 'Low': return 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 border-emerald-100 dark:border-emerald-800';
            default: return 'text-slate-500 bg-slate-50';
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">

            {/* Header & Filter */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Task Planner</h2>
                    <p className="text-slate-500 dark:text-slate-400">Stay organized and conquer your goals.</p>
                </div>

                <div className="flex gap-4 w-full md:w-auto">
                    <div className="flex bg-white dark:bg-slate-800 rounded-xl p-1 shadow-sm border border-slate-200 dark:border-slate-700">
                        {['all', 'pending', 'completed'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all duration-200 ${filter === f
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => { setIsAdding(!isAdding); cancelEdit(); }}
                        className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all shadow-md active:scale-95 ${isAdding
                                ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/30'
                            }`}
                    >
                        {isAdding ? <><X size={18} /> Cancel</> : <><Plus size={18} /> New Task</>}
                    </button>
                </div>
            </div>

            {/* Add New Task Form (Collapsible) */}
            <div className={clsx(
                "bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden transition-all duration-300 ease-in-out",
                isAdding ? "max-h-[500px] opacity-100 shadow-xl mb-8 p-6" : "max-h-0 opacity-0 p-0 border-0"
            )}>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Create New Task</h3>
                <form onSubmit={handleAdd} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Title</label>
                            <input
                                type="text" required placeholder="What needs to be done?"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Subject</label>
                            <input
                                type="text" placeholder="e.g. Math, Science"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                value={newTask.subject} onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Due Date</label>
                                <input
                                    type="date"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    value={newTask.date} onChange={(e) => setNewTask({ ...newTask, date: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Priority</label>
                                <select
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                    value={newTask.priority} onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                                >
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end pt-2">
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-500/30 transition-all active:scale-95">
                            Add Task
                        </button>
                    </div>
                </form>
            </div>

            {/* Task List */}
            <div className="space-y-4">
                {filteredTasks.length === 0 ? (
                    <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/30 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700/50">
                        <p className="text-slate-400 text-lg font-medium">No tasks found. Relax or start planning!</p>
                    </div>
                ) : (
                    filteredTasks.map(task => (
                        <div
                            key={task.id}
                            className={clsx(
                                "group relative p-5 rounded-2xl border transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-0.5",
                                task.completed
                                    ? "bg-slate-50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-800/50 opacity-70"
                                    : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 shadow-sm"
                            )}
                        >
                            {editingId === task.id ? (
                                /* Edit Mode */
                                <form onSubmit={handleUpdate} className="grid md:grid-cols-12 gap-4 items-end animate-in fade-in">
                                    <div className="md:col-span-4">
                                        <input className="w-full p-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600" value={editForm.title} onChange={e => setEditForm({ ...editForm, title: e.target.value })} autoFocus />
                                    </div>
                                    <div className="md:col-span-3">
                                        <input className="w-full p-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600" value={editForm.subject} onChange={e => setEditForm({ ...editForm, subject: e.target.value })} />
                                    </div>
                                    <div className="md:col-span-3 flex gap-2">
                                        <input type="date" className="w-full p-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600" value={editForm.date} onChange={e => setEditForm({ ...editForm, date: e.target.value })} />
                                        <select className="p-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600" value={editForm.priority} onChange={e => setEditForm({ ...editForm, priority: e.target.value })}>
                                            <option>High</option><option>Medium</option><option>Low</option>
                                        </select>
                                    </div>
                                    <div className="md:col-span-2 flex gap-2 justify-end">
                                        <button type="submit" className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600"><Save size={18} /></button>
                                        <button type="button" onClick={cancelEdit} className="p-2 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300"><X size={18} /></button>
                                    </div>
                                </form>
                            ) : (
                                /* View Mode */
                                <div className="flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-4 flex-1">
                                        <button
                                            onClick={() => toggleTask(task.id)}
                                            className={clsx(
                                                "transition-all duration-300 rounded-full p-1",
                                                task.completed ? "text-emerald-500 hover:text-emerald-600" : "text-slate-300 hover:text-indigo-500"
                                            )}
                                        >
                                            {task.completed ? <CheckCircle size={28} className="fill-current" /> : <Circle size={28} />}
                                        </button>

                                        <div className="flex-1">
                                            <h4 className={clsx(
                                                "text-lg font-semibold transition-all mb-1",
                                                task.completed ? "text-slate-400 line-through decoration-slate-300" : "text-slate-900 dark:text-white"
                                            )}>
                                                {task.title}
                                            </h4>

                                            <div className="flex flex-wrap items-center gap-3 text-sm">
                                                <span className={twMerge("px-2.5 py-0.5 rounded-md text-xs font-bold border", getPriorityClasses(task.priority))}>
                                                    {task.priority}
                                                </span>
                                                {task.subject && (
                                                    <span className="text-slate-500 dark:text-slate-400 font-medium">
                                                        {task.subject}
                                                    </span>
                                                )}
                                                {task.date && (
                                                    <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500 text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                                                        <Calendar size={12} /> {task.date}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => startEdit(task)}
                                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors"
                                            title="Edit Task"
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => deleteTask(task.id)}
                                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors"
                                            title="Delete Task"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

        </div>
    );
};

export default Planner;
