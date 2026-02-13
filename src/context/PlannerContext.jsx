import React, { createContext, useContext, useEffect, useState } from 'react';

const PlannerContext = createContext();

export const usePlanner = () => {
    return useContext(PlannerContext);
};

export const PlannerProvider = ({ children }) => {
    // Initialize state from localStorage or defaults with safe parsing
    const [tasks, setTasks] = useState(() => {
        try {
            const saved = localStorage.getItem('tasks');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Failed to parse tasks:", e);
            return [];
        }
    });

    const [notes, setNotes] = useState(() => {
        try {
            const saved = localStorage.getItem('notes');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Failed to parse notes:", e);
            return [];
        }
    });

    const [studyTime, setStudyTime] = useState(() => {
        try {
            const saved = localStorage.getItem('studyTime');
            return saved ? JSON.parse(saved) : { total: 0, today: 0, lastSessionDate: null };
        } catch (e) {
            console.error("Failed to parse studyTime:", e);
            return { total: 0, today: 0, lastSessionDate: null };
        }
    });

    const [theme, setTheme] = useState(() => {
        try {
            const saved = localStorage.getItem('theme');
            // Handle raw string "light"/"dark" or JSON string "\"light\""
            if (saved === 'dark' || saved === 'light') return saved;
            return saved ? JSON.parse(saved) : 'light';
        } catch (e) {
            console.warn("Theme parse error, defaulting to light:", e);
            return 'light';
        }
    });

    // Effects to save data
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        localStorage.setItem('notes', JSON.stringify(notes));
    }, [notes]);

    useEffect(() => {
        localStorage.setItem('studyTime', JSON.stringify(studyTime));
    }, [studyTime]);

    useEffect(() => {
        // Persist theme
        localStorage.setItem('theme', JSON.stringify(theme));

        // Apply theme class to HTML element
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    // Actions
    const addTask = (task) => {
        setTasks([...tasks, { ...task, id: Date.now(), completed: false, createdAt: new Date().toISOString() }]);
    };

    const updateTask = (id, updatedFields) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, ...updatedFields } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const addNote = (note) => {
        setNotes([...notes, { ...note, id: Date.now(), createdAt: new Date().toISOString() }]);
    };

    const deleteNote = (id) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    const updateStudyTime = (minutes) => {
        setStudyTime(prev => {
            const today = new Date().toDateString();
            const isNewDay = prev.lastSessionDate !== today;

            return {
                total: prev.total + minutes,
                today: isNewDay ? minutes : prev.today + minutes,
                lastSessionDate: today
            };
        });
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const value = {
        tasks,
        notes,
        studyTime,
        theme,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        addNote,
        deleteNote,
        updateStudyTime,
        toggleTheme
    };

    return (
        <PlannerContext.Provider value={value}>
            {children}
        </PlannerContext.Provider>
    );
};
