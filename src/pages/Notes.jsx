import React, { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Plus, Trash2, Edit2, Save, X, StickyNote } from 'lucide-react';

const Notes = () => {
    const { notes, addNote, deleteNote } = usePlanner();
    const [newNote, setNewNote] = useState({ subject: '', content: '' });
    const [isAdding, setIsAdding] = useState(false);

    // In a real app we might want edit functionality, but for now we'll stick to add/delete
    // per the requirements, but I'll add a simple content view expansion if needed.
    // Actually, let's keep it simple: Card view.

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newNote.subject || !newNote.content) return;
        addNote(newNote);
        setNewNote({ subject: '', content: '' });
        setIsAdding(false);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">

            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My Notes</h2>
                    <p className="text-gray-500 dark:text-gray-400">Capture your ideas and study materials.</p>
                </div>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95"
                >
                    {isAdding ? <><X size={18} /> Cancel</> : <><Plus size={18} /> New Note</>}
                </button>
            </div>

            {/* Add Note Form */}
            {isAdding && (
                <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 animate-in slide-in-from-top-4 duration-300">
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Subject / Title"
                            className="w-full text-lg font-bold px-4 py-2 rounded-lg border-b border-gray-100 dark:border-gray-700 bg-transparent focus:ring-0 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-900 dark:text-white"
                            value={newNote.subject}
                            onChange={(e) => setNewNote({ ...newNote, subject: e.target.value })}
                            autoFocus
                        />
                        <textarea
                            placeholder="Write your note here..."
                            rows={4}
                            className="w-full px-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-900/50 focus:bg-white dark:focus:bg-gray-900 border border-transparent focus:border-blue-500 outline-none transition-all resize-none text-gray-700 dark:text-gray-300"
                            value={newNote.content}
                            onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                        />
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium shadow-md transition-all active:scale-95 flex items-center gap-2"
                            >
                                <Save size={18} /> Save Note
                            </button>
                        </div>
                    </div>
                </form>
            )}

            {/* Notes Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {notes.length === 0 && !isAdding ? (
                    <div className="col-span-full text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                        <StickyNote size={48} className="mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-500 dark:text-gray-400 text-lg">No notes yet.</p>
                    </div>
                ) : (
                    notes.map(note => (
                        <div key={note.id} className="group bg-yellow-50 dark:bg-gray-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-yellow-100 dark:border-gray-700 relative hover:-translate-y-1">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-lg text-gray-900 dark:text-white line-clamp-1">{note.subject}</h3>
                                <span className="text-xs text-gray-400 bg-white dark:bg-gray-700 px-2 py-1 rounded-full whitespace-nowrap">
                                    {new Date(note.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 text-sm whitespace-pre-wrap line-clamp-6">{note.content}</p>

                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                                <button
                                    onClick={() => deleteNote(note.id)}
                                    className="p-2 bg-white dark:bg-gray-700 rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 shadow-sm transition-colors"
                                    title="Delete"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

        </div>
    );
};

export default Notes;
