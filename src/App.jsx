import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiBookOpen } from 'react-icons/fi';
import StudyScheduler from './components/StudyScheduler';
import TaskList from './components/TaskList';
import LiveTimer from './components/LiveTimer';
import ProgressTracker from './components/ProgressTracker';
import AlarmNotification from './components/AlarmNotification';
import ExamModeToggle from './components/ExamModeToggle';
import { useTimer } from './hooks/useTimer';
import { useAlarm } from './hooks/useAlarm';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getTodayKey } from './utils/timeCalculations';

function App() {
  const [tasks, setTasks] = useLocalStorage('study_tasks', []);
  const [isExamMode, setIsExamMode] = useLocalStorage('exam_mode', false);
  const [sessionActive, setSessionActive] = useState(false);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [notification, setNotification] = useState({ show: false, type: '', message: '' });
  const [dailyProgress, setDailyProgress] = useLocalStorage('daily_progress', {});

  const { playAlarm } = useAlarm();

  const handleTaskComplete = (task, taskIndex) => {
    setCompletedTasks((prev) => [...prev, taskIndex]);
    playAlarm();
    setNotification({
      show: true,
      type: 'task_complete',
      message: `Great job! You've completed "${task.topic}". Time for the next task!`,
    });
  };

  const handleSessionComplete = () => {
    playAlarm();
    setNotification({
      show: true,
      type: 'session_complete',
      message: 'Study session completed! Time to rest and recharge. 🎉',
    });
    setSessionActive(false);

    // Update daily progress
    const todayKey = getTodayKey();
    const sessionMinutes = Math.floor(timer.elapsedTime / 60);
    setDailyProgress({
      ...dailyProgress,
      [todayKey]: {
        totalMinutes: (dailyProgress[todayKey]?.totalMinutes || 0) + sessionMinutes,
        sessionsCompleted: (dailyProgress[todayKey]?.sessionsCompleted || 0) + 1,
      },
    });
  };

  const timer = useTimer(tasks, handleTaskComplete, handleSessionComplete);

  const handleStartSession = () => {
    if (tasks.length === 0) {
      alert('Please add at least one task before starting the session');
      return;
    }
    setSessionActive(true);
    setCompletedTasks([]);
    timer.start();
  };

  const handleStopSession = () => {
    setSessionActive(false);
    timer.reset();
    setCompletedTasks([]);
  };

  const handleExamModeToggle = () => {
    if (!sessionActive) {
      setIsExamMode(!isExamMode);
    }
  };

  useEffect(() => {
    // When session becomes active with exam mode, lock it
    if (sessionActive && isExamMode) {
      // Session is locked
    }
  }, [sessionActive, isExamMode]);

  const closeNotification = () => {
    setNotification({ show: false, type: '', message: '' });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12 animate-in">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-lg rounded-2xl px-8 py-4 shadow-xl border border-white/20 mb-4">
            <FiBookOpen className="text-4xl text-primary-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gradient">
              Smart Study Timer
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Plan your study sessions, stay focused, and track your progress with automated alerts
          </p>
        </header>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Exam Mode Toggle */}
          <div className="animate-in">
            <ExamModeToggle
              isExamMode={isExamMode}
              onToggle={handleExamModeToggle}
              isSessionActive={sessionActive}
            />
          </div>

          {/* Timer Section - Full Width When Active */}
          {sessionActive && (
            <div className="animate-in">
              <LiveTimer
                currentTask={timer.currentTask}
                timeRemainingInTask={timer.timeRemainingInTask}
                totalTimeRemaining={timer.totalTimeRemaining}
                isRunning={timer.isRunning}
                isPaused={timer.isPaused}
                onStart={timer.start}
                onPause={timer.pause}
                onResume={timer.resume}
                onStop={handleStopSession}
                tasks={tasks}
                currentTaskIndex={timer.currentTaskIndex}
              />
            </div>
          )}

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Study Scheduler */}
              <div className="animate-in">
                <StudyScheduler
                  tasks={tasks}
                  setTasks={setTasks}
                  isExamMode={sessionActive && isExamMode}
                  onStartSession={handleStartSession}
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Progress Tracker */}
              <div className="animate-in">
                <ProgressTracker
                  tasks={tasks}
                  completedTasks={completedTasks}
                  elapsedTime={timer.elapsedTime}
                />
              </div>

              {/* Task List */}
              <div className="animate-in">
                <div className="card">
                  <h2 className="text-2xl font-bold text-gradient mb-4">Task Overview</h2>
                  <TaskList
                    tasks={tasks}
                    currentTaskIndex={timer.currentTaskIndex}
                    completedTasks={completedTasks}
                    isExamMode={sessionActive && isExamMode}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Made with ❤️ for focused studying</p>
        </footer>
      </div>

      {/* Alarm Notification */}
      <AlarmNotification
        show={notification.show}
        type={notification.type}
        message={notification.message}
        onClose={closeNotification}
      />
    </div>
  );
}

export default App;
