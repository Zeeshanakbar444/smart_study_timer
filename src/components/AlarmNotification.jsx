import React, { useEffect } from 'react';
import { FiCheckCircle, FiClock, FiX } from 'react-icons/fi';

const AlarmNotification = ({ show, type, message, onClose, autoClose = true }) => {
    useEffect(() => {
        if (show && autoClose) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000); // Auto close after 5 seconds

            return () => clearTimeout(timer);
        }
    }, [show, autoClose, onClose]);

    if (!show) return null;

    const getNotificationStyle = () => {
        switch (type) {
            case 'task_complete':
                return 'bg-gradient-to-r from-green-500 to-emerald-500';
            case 'session_complete':
                return 'bg-gradient-to-r from-purple-500 to-pink-500';
            default:
                return 'bg-gradient-to-r from-blue-500 to-cyan-500';
        }
    };

    const getIcon = () => {
        switch (type) {
            case 'task_complete':
            case 'session_complete':
                return <FiCheckCircle className="text-4xl" />;
            default:
                return <FiClock className="text-4xl" />;
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
            <div className={`${getNotificationStyle()} text-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-slide-up relative`}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                    <FiX className="text-xl" />
                </button>

                <div className="flex flex-col items-center text-center">
                    <div className="mb-4 p-4 bg-white/20 rounded-full">
                        {getIcon()}
                    </div>

                    <h2 className="text-2xl font-bold mb-2">
                        {type === 'task_complete' && '✅ Task Completed!'}
                        {type === 'session_complete' && '🎉 Session Complete!'}
                    </h2>

                    <p className="text-lg mb-6 opacity-90">{message}</p>

                    <button
                        onClick={onClose}
                        className="bg-white text-gray-800 font-semibold py-3 px-8 rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AlarmNotification;
