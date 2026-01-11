import React from 'react';
import { FiLock, FiUnlock } from 'react-icons/fi';

const ExamModeToggle = ({ isExamMode, onToggle, isSessionActive }) => {
    return (
        <div className="card">
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    {isExamMode ? (
                        <div className="p-2 bg-red-100 rounded-lg">
                            <FiLock className="text-red-600 text-xl" />
                        </div>
                    ) : (
                        <div className="p-2 bg-green-100 rounded-lg">
                            <FiUnlock className="text-green-600 text-xl" />
                        </div>
                    )}
                    <div>
                        <h3 className="font-semibold text-gray-800">Exam Mode</h3>
                        <p className="text-sm text-gray-500">
                            {isExamMode
                                ? 'Locked - Focus on studying'
                                : 'Editing allowed'}
                        </p>
                    </div>
                </div>

                <button
                    onClick={onToggle}
                    disabled={isSessionActive}
                    className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-300 ${isExamMode ? 'bg-red-500' : 'bg-gray-300'
                        } ${isSessionActive ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                    <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-300 ${isExamMode ? 'translate-x-7' : 'translate-x-1'
                            }`}
                    />
                </button>
            </div>

            {isExamMode && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-700">
                        <strong>Exam Mode is ON.</strong> You cannot edit tasks during an active study session.
                    </p>
                </div>
            )}
        </div>
    );
};

export default ExamModeToggle;
