import React from 'react';
import { FiCheckCircle, FiTarget, FiTrendingUp, FiClock } from 'react-icons/fi';
import { formatDuration, getTodayKey } from '../utils/timeCalculations';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ProgressTracker = ({ tasks, completedTasks, elapsedTime }) => {
    const [dailyProgress, setDailyProgress] = useLocalStorage('daily_progress', {});
    const todayKey = getTodayKey();

    const todayStats = dailyProgress[todayKey] || { totalMinutes: 0, sessionsCompleted: 0 };
    const totalTasksCompleted = completedTasks.length;
    const totalTasks = tasks.length;
    const progressPercentage = totalTasks > 0 ? Math.round((totalTasksCompleted / totalTasks) * 100) : 0;

    const currentSessionMinutes = Math.floor(elapsedTime / 60);
    const totalStudyTimeToday = todayStats.totalMinutes + currentSessionMinutes;

    return (
        <div className="card">
            <h2 className="text-2xl font-bold text-gradient mb-6">Progress Tracker</h2>

            {/* Progress Bar */}
            <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-600">Session Progress</span>
                    <span className="text-sm font-bold text-primary-600">{progressPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                        className="progress-bar"
                        style={{ width: `${progressPercentage}%` }}
                    />
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Tasks Completed */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                        <FiCheckCircle className="text-green-600 text-xl" />
                        <span className="text-xs text-green-600 font-medium">Completed</span>
                    </div>
                    <p className="text-2xl font-bold text-green-700">
                        {totalTasksCompleted}/{totalTasks}
                    </p>
                    <p className="text-xs text-green-600 mt-1">tasks</p>
                </div>

                {/* Total Tasks */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                        <FiTarget className="text-blue-600 text-xl" />
                        <span className="text-xs text-blue-600 font-medium">Total</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-700">{totalTasks}</p>
                    <p className="text-xs text-blue-600 mt-1">tasks</p>
                </div>

                {/* Current Session Time */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
                    <div className="flex items-center gap-2 mb-2">
                        <FiClock className="text-purple-600 text-xl" />
                        <span className="text-xs text-purple-600 font-medium">Session</span>
                    </div>
                    <p className="text-2xl font-bold text-purple-700">{currentSessionMinutes}</p>
                    <p className="text-xs text-purple-600 mt-1">minutes</p>
                </div>

                {/* Today's Total */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-4 rounded-xl border border-orange-200">
                    <div className="flex items-center gap-2 mb-2">
                        <FiTrendingUp className="text-orange-600 text-xl" />
                        <span className="text-xs text-orange-600 font-medium">Today</span>
                    </div>
                    <p className="text-2xl font-bold text-orange-700">{totalStudyTimeToday}</p>
                    <p className="text-xs text-orange-600 mt-1">minutes</p>
                </div>
            </div>

            {/* Motivational Message */}
            {progressPercentage > 0 && (
                <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl border border-primary-200">
                    <p className="text-sm font-medium text-center">
                        {progressPercentage === 100 ? (
                            <span className="text-green-700">🎉 Amazing! You've completed all tasks!</span>
                        ) : progressPercentage >= 75 ? (
                            <span className="text-primary-700">💪 Great progress! Keep going!</span>
                        ) : progressPercentage >= 50 ? (
                            <span className="text-blue-700">👍 Halfway there! Stay focused!</span>
                        ) : progressPercentage >= 25 ? (
                            <span className="text-purple-700">🚀 Good start! Keep it up!</span>
                        ) : (
                            <span className="text-accent-700">✨ You've got this! Let's begin!</span>
                        )}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ProgressTracker;
