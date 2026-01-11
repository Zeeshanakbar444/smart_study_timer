import { useState, useEffect, useRef, useCallback } from 'react';
import { getCurrentTaskIndex, getTimeRemainingInCurrentTask } from '../utils/timeCalculations';

export const useTimer = (tasks, onTaskComplete, onSessionComplete) => {
    const [elapsedTime, setElapsedTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const intervalRef = useRef(null);
    const previousTaskIndexRef = useRef(-1);

    const totalDuration = tasks.reduce((sum, task) => sum + task.duration, 0);
    const currentTaskIndex = getCurrentTaskIndex(tasks, elapsedTime);
    const currentTask = tasks[currentTaskIndex];
    const timeRemainingInTask = getTimeRemainingInCurrentTask(tasks, elapsedTime);
    const totalTimeRemaining = totalDuration - elapsedTime;

    const start = useCallback(() => {
        setIsRunning(true);
        setIsPaused(false);
    }, []);

    const pause = useCallback(() => {
        setIsPaused(true);
        setIsRunning(false);
    }, []);

    const resume = useCallback(() => {
        setIsPaused(false);
        setIsRunning(true);
    }, []);

    const reset = useCallback(() => {
        setElapsedTime(0);
        setIsRunning(false);
        setIsPaused(false);
        previousTaskIndexRef.current = -1;
    }, []);

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setElapsedTime(prev => {
                    const newElapsed = prev + 1;

                    // Check if we've completed the session
                    if (newElapsed >= totalDuration) {
                        setIsRunning(false);
                        if (onSessionComplete) {
                            onSessionComplete();
                        }
                        return totalDuration;
                    }

                    return newElapsed;
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, totalDuration, onSessionComplete]);

    // Check for task completion
    useEffect(() => {
        if (currentTaskIndex !== previousTaskIndexRef.current && previousTaskIndexRef.current !== -1) {
            if (onTaskComplete && previousTaskIndexRef.current < tasks.length) {
                onTaskComplete(tasks[previousTaskIndexRef.current], previousTaskIndexRef.current);
            }
        }
        previousTaskIndexRef.current = currentTaskIndex;
    }, [currentTaskIndex, onTaskComplete, tasks]);

    return {
        elapsedTime,
        totalDuration,
        currentTaskIndex,
        currentTask,
        timeRemainingInTask,
        totalTimeRemaining,
        isRunning,
        isPaused,
        start,
        pause,
        resume,
        reset,
    };
};
