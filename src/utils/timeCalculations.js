// Time formatting and calculation utilities

export const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const parseTimeToSeconds = (hours, minutes) => {
    return (parseInt(hours) || 0) * 3600 + (parseInt(minutes) || 0) * 60;
};

export const calculateTotalDuration = (tasks) => {
    return tasks.reduce((total, task) => total + task.duration, 0);
};

export const getCurrentTaskIndex = (tasks, elapsedTime) => {
    let accumulated = 0;
    for (let i = 0; i < tasks.length; i++) {
        accumulated += tasks[i].duration;
        if (elapsedTime < accumulated) {
            return i;
        }
    }
    return tasks.length - 1;
};

export const getTimeRemainingInCurrentTask = (tasks, elapsedTime) => {
    let accumulated = 0;
    for (let i = 0; i < tasks.length; i++) {
        const taskEnd = accumulated + tasks[i].duration;
        if (elapsedTime < taskEnd) {
            return taskEnd - elapsedTime;
        }
        accumulated = taskEnd;
    }
    return 0;
};

export const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
};

export const getTodayKey = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
};
