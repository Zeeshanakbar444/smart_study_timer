import React from 'react';
import { FiCheck, FiClock, FiPlay } from 'react-icons/fi';
import { SUBJECT_COLORS } from '../utils/constants';
import { formatDuration } from '../utils/timeCalculations';

const TaskList = ({ tasks, currentTaskIndex, completedTasks, isExamMode }) => {
    const getTaskStatus = (index) => {
        if (completedTasks.includes(index)) return 'completed';
        if (index === currentTaskIndex) return 'current';
        return 'pending';
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 border-green-300';
            case 'current':
                return 'bg-blue-100 border-blue-400 ring-4 ring-blue-200';
            case 'pending':
                return 'bg-gray-50 border-gray-200';
            default:
                return 'bg-gray-50 border-gray-200';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed':
                return <FiCheck className="text-green-600" />;
            case 'current':
                return <FiPlay className="text-blue-600" />;
            case 'pending':
                return <FiClock className="text-gray-400" />;
            default:
                return null;
        }
    };

    if (tasks.length === 0) {
        return (
            <div className="card text-center py-12">
                <p className="text-gray-500 text-lg">No tasks scheduled yet.</p>
                <p className="text-gray-400 text-sm mt-2">Add your first study task to get started!</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {tasks.map((task, index) => {
                const status = getTaskStatus(index);
                const subjectColor = SUBJECT_COLORS[task.subject] || SUBJECT_COLORS.Other;

                return (
                    <div
                        key={index}
                        className={`p-4 rounded-xl border-2 transition-all duration-300 ${getStatusColor(status)} ${status === 'current' ? 'animate-pulse-slow' : ''
                            }`}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1">
                                <div className="mt-1">
                                    {getStatusIcon(status)}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap mb-2">
                                        <span className={`task-badge border ${subjectColor}`}>
                                            {task.subject}
                                        </span>
                                        {status === 'current' && (
                                            <span className="task-badge bg-blue-500 text-white border-blue-500 animate-pulse">
                                                In Progress
                                            </span>
                                        )}
                                        {status === 'completed' && (
                                            <span className="task-badge bg-green-500 text-white border-green-500">
                                                Completed
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="font-semibold text-gray-800 text-lg break-words">
                                        {task.topic}
                                    </h3>

                                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                                        <FiClock className="flex-shrink-0" />
                                        <span>{formatDuration(task.duration)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default TaskList;
