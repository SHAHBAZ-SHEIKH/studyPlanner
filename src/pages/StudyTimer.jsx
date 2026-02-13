import React, { useState, useEffect } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';

const StudyTimer = () => {
    const { updateStudyTime } = usePlanner();

    // Timer settings
    const STUDY_TIME = 25 * 60;
    const BREAK_TIME = 5 * 60;

    const [timeLeft, setTimeLeft] = useState(STUDY_TIME);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('study'); // study or break

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            // Timer finished
            setIsActive(false);
            if (mode === 'study') {
                updateStudyTime(25); // Add 25 minutes
                alert("Great job! Take a short break.");
                setMode('break');
                setTimeLeft(BREAK_TIME);
            } else {
                alert("Break is over! Ready to focus again?");
                setMode('study');
                setTimeLeft(STUDY_TIME);
            }
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'study' ? STUDY_TIME : BREAK_TIME);
    };

    const switchMode = (newMode) => {
        setIsActive(false);
        setMode(newMode);
        setTimeLeft(newMode === 'study' ? STUDY_TIME : BREAK_TIME);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = ((mode === 'study' ? STUDY_TIME : BREAK_TIME) - timeLeft) / (mode === 'study' ? STUDY_TIME : BREAK_TIME) * 100;

    return (
        <div className="max-w-2xl mx-auto text-center space-y-10 py-10 animate-in zoom-in-95 duration-500">

            <div className="space-y-4">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Pomodoro Focus Timer</h2>
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => switchMode('study')}
                        className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${mode === 'study' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}
                    >
                        <Brain size={18} /> Focus
                    </button>
                    <button
                        onClick={() => switchMode('break')}
                        className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all ${mode === 'break' ? 'bg-green-600 text-white shadow-lg shadow-green-500/30' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}
                    >
                        <Coffee size={18} /> Break
                    </button>
                </div>
            </div>

            <div className="relative w-80 h-80 mx-auto flex items-center justify-center">
                {/* Circular Progress Ring */}
                <div className="absolute inset-0 rounded-full border-8 border-gray-100 dark:border-gray-800"></div>
                <svg className="absolute inset-0 w-full h-full transform -rotate-90 drop-shadow-md">
                    <circle
                        cx="160"
                        cy="160"
                        r="156"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={2 * Math.PI * 156}
                        strokeDashoffset={2 * Math.PI * 156 * (1 - progress / 100)}
                        className={`transition-all duration-1000 linear ${mode === 'study' ? 'text-blue-500' : 'text-green-500'}`}
                    />
                </svg>

                <div className="relative z-10 flex flex-col items-center">
                    <span className="text-7xl font-mono font-bold tracking-tighter text-gray-900 dark:text-white">
                        {formatTime(timeLeft)}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 mt-2 font-medium uppercase tracking-widest text-sm">
                        {isActive ? 'Running' : 'Paused'}
                    </span>
                </div>
            </div>

            <div className="flex justify-center gap-6">
                <button
                    onClick={toggleTimer}
                    className={`px-8 py-4 rounded-2xl flex items-center gap-2 font-bold text-lg transition-all active:scale-95 ${isActive ? 'bg-yellow-500 hover:bg-yellow-600 text-white shadow-lg shadow-yellow-500/30' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30'}`}
                >
                    {isActive ? <><Pause /> Pause</> : <><Play /> Start</>}
                </button>
                <button
                    onClick={resetTimer}
                    className="px-6 py-4 rounded-2xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-all active:scale-95"
                >
                    <RotateCcw />
                </button>
            </div>

        </div>
    );
};

export default StudyTimer;
