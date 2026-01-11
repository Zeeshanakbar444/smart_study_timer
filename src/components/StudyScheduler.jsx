import React, { useState } from 'react';
import { FiPlus, FiTrash2, FiCalendar, FiBook } from 'react-icons/fi';
import { DEFAULT_SUBJECTS } from '../utils/constants';
import { calculateTotalDuration, formatDuration } from '../utils/timeCalculations';

const StudyScheduler = ({ tasks, setTasks, isExamMode, onStartSession }) => {
    const [newTask, setNewTask] = useState({
        subject: 'Mathematics',
        topic: '',
        hours: 0,
        minutes: 30,
    });

    const handleAddTask = (e) => {
        e.preventDefault();

        if (!newTask.topic.trim()) {
            alert('Please enter a topic name');
            return;
        }

        const durationInSeconds = (parseInt(newTask.hours) || 0) * 3600 + (parseInt(newTask.minutes) || 0) * 60;

        if (durationInSeconds === 0) {
            alert('Please set a duration greater than 0');
            return;
        }

        const task = {
            subject: newTask.subject,
            topic: newTask.topic.trim(),
            duration: durationInSeconds,
        };

        setTasks([...tasks, task]);

        // Reset form
        setNewTask({
            subject: 'Mathematics',
            topic: '',
            hours: 0,
            minutes: 30,
        });
    };

    const handleRemoveTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    const totalDuration = calculateTotalDuration(tasks);

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gradient flex items-center gap-2">
                    <FiCalendar />
                    Study Schedule
                </h2>
            </div>

            {/* Add Task Form */}
            <form onSubmit={handleAddTask} className="mb-6 p-6 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl border border-primary-200">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <FiPlus className="text-primary-600" />
                    Add New Task
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {/* Subject Select */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Subject
                        </label>
                        <select
                            value={newTask.subject}
                            onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}
                            className="input-field"
                            disabled={isExamMode}
                        >
                            {DEFAULT_SUBJECTS.map((subject) => (
                                <option key={subject} value={subject}>
                                    {subject}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Topic Input */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Topic
                        </label>
                        <input
                            type="text"
                            value={newTask.topic}
                            onChange={(e) => setNewTask({ ...newTask, topic: e.target.value })}
                            placeholder="e.g., Algebra - Quadratic Equations"
                            className="input-field"
                            disabled={isExamMode}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                    {/* Hours */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Hours
                        </label>
                        <input
                            type="number"
                            min="0"
                            max="23"
                            value={newTask.hours}
                            onChange={(e) => setNewTask({ ...newTask, hours: parseInt(e.target.value) || 0 })}
                            className="input-field"
                            disabled={isExamMode}
                        />
                    </div>

                    {/* Minutes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Minutes
                        </label>
                        <input
                            type="number"
                            min="0"
                            max="59"
                            value={newTask.minutes}
                            onChange={(e) => setNewTask({ ...newTask, minutes: parseInt(e.target.value) || 0 })}
                            className="input-field"
                            disabled={isExamMode}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn-primary w-full"
                    disabled={isExamMode}
                >
                    <FiPlus className="inline mr-2" />
                    Add Task
                </button>
            </form>

            {/* Task List Summary */}
            {tasks.length > 0 && (
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                            <FiBook />
                            Scheduled Tasks ({tasks.length})
                        </h3>
                        <div className="text-right">
                            <p className="text-sm text-gray-600">Total Duration</p>
                            <p className="text-lg font-bold text-primary-600">{formatDuration(totalDuration)}</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        {tasks.map((task, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-primary-300 transition-colors"
                            >
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-gray-800 truncate">{task.topic}</h4>
                                    <p className="text-sm text-gray-600">
                                        {task.subject} • {formatDuration(task.duration)}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleRemoveTask(index)}
                                    disabled={isExamMode}
                                    className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    title="Remove task"
                                >
                                    <FiTrash2 />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Start Session Button */}
            {tasks.length > 0 && !isExamMode && (
                <button
                    onClick={onStartSession}
                    className="btn-primary w-full text-lg py-4"
                >
                    Start Study Session →
                </button>
            )}

            {tasks.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                    <FiBook className="text-5xl mx-auto mb-3 opacity-50" />
                    <p>No tasks scheduled yet.</p>
                    <p className="text-sm mt-1">Add your first task to get started!</p>
                </div>
            )}
        </div>
    );
};

export default StudyScheduler;
