import React from 'react';
import { FiPlay, FiPause, FiSquare, FiChevronRight } from 'react-icons/fi';
import { formatTime, formatDuration } from '../utils/timeCalculations';
import { SUBJECT_COLORS } from '../utils/constants';

const LiveTimer = ({
    currentTask,
    timeRemainingInTask,
    totalTimeRemaining,
    isRunning,
    isPaused,
    onStart,
    onPause,
    onResume,
    onStop,
    tasks,
    currentTaskIndex,
}) => {
    const nextTask = tasks[currentTaskIndex + 1];
    const progress = currentTask
        ? ((currentTask.duration - timeRemainingInTask) / currentTask.duration) * 100
        : 0;

    return (
        <div className="card-gradient relative overflow-hidden">
            {/* Background animation */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse-slow delay-1000" />
            </div>

            <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-8 text-center">Live Study Timer</h2>

                {!currentTask ? (
                    <div className="text-center py-12">
                        <p className="text-white/80 text-xl mb-6">Ready to start your study session?</p>
                        <button onClick={onStart} className="btn-secondary text-xl py-4 px-8">
                            <FiPlay className="inline mr-2" />
                            Start Session
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Timer Display */}
                        <div className="text-center mb-8">
                            <div className="timer-display mb-4" style={{ color: 'white' }}>
                                {formatTime(timeRemainingInTask)}
                            </div>
                            <p className="text-white/80 text-lg">remaining in current task</p>
                        </div>

                        {/* Progress Ring */}
                        <div className="flex justify-center mb-8">
                            <div className="relative w-48 h-48">
                                <svg className="transform -rotate-90 w-48 h-48">
                                    <circle
                                        cx="96"
                                        cy="96"
                                        r="88"
                                        stroke="rgba(255,255,255,0.2)"
                                        strokeWidth="12"
                                        fill="none"
                                    />
                                    <circle
                                        cx="96"
                                        cy="96"
                                        r="88"
                                        stroke="white"
                                        strokeWidth="12"
                                        fill="none"
                                        strokeDasharray={`${2 * Math.PI * 88}`}
                                        strokeDashoffset={`${2 * Math.PI * 88 * (1 - progress / 100)}`}
                                        className="transition-all duration-1000"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center">
                                        <p className="text-4xl font-bold text-white">{Math.round(progress)}%</p>
                                        <p className="text-white/80 text-sm">Complete</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Current Task Info */}
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-6">
                            <p className="text-white/80 text-sm mb-2">Currently Studying</p>
                            <h3 className="text-2xl font-bold text-white mb-2">{currentTask.topic}</h3>
                            <div className="flex items-center gap-2">
                                <span className={`task-badge ${SUBJECT_COLORS[currentTask.subject]} opacity-90`}>
                                    {currentTask.subject}
                                </span>
                                <span className="text-white/80 text-sm">
                                    • {formatDuration(currentTask.duration)}
                                </span>
                            </div>
                        </div>

                        {/* Next Task Preview */}
                        {nextTask && (
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-6 border border-white/20">
                                <div className="flex items-center gap-3">
                                    <FiChevronRight className="text-white text-xl flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white/60 text-xs mb-1">Up Next</p>
                                        <p className="text-white font-semibold truncate">{nextTask.topic}</p>
                                    </div>
                                    <span className="text-white/80 text-sm flex-shrink-0">
                                        {formatDuration(nextTask.duration)}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Total Time Remaining */}
                        <div className="text-center mb-6">
                            <p className="text-white/60 text-sm">Total Session Time Remaining</p>
                            <p className="text-white text-xl font-semibold">{formatTime(totalTimeRemaining)}</p>
                        </div>

                        {/* Control Buttons */}
                        <div className="flex justify-center gap-4">
                            {!isRunning && !isPaused && (
                                <button onClick={onStart} className="btn-secondary">
                                    <FiPlay className="inline mr-2" />
                                    Start
                                </button>
                            )}

                            {isRunning && (
                                <button onClick={onPause} className="btn-secondary">
                                    <FiPause className="inline mr-2" />
                                    Pause
                                </button>
                            )}

                            {isPaused && (
                                <>
                                    <button onClick={onResume} className="btn-primary">
                                        <FiPlay className="inline mr-2" />
                                        Resume
                                    </button>
                                    <button onClick={onStop} className="btn-danger">
                                        <FiSquare className="inline mr-2" />
                                        Stop
                                    </button>
                                </>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default LiveTimer;
