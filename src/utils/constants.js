// Constants for the application

export const SUBJECT_COLORS = {
    Mathematics: 'bg-blue-100 text-blue-700 border-blue-300',
    Science: 'bg-green-100 text-green-700 border-green-300',
    English: 'bg-purple-100 text-purple-700 border-purple-300',
    History: 'bg-orange-100 text-orange-700 border-orange-300',
    Geography: 'bg-teal-100 text-teal-700 border-teal-300',
    Physics: 'bg-indigo-100 text-indigo-700 border-indigo-300',
    Chemistry: 'bg-pink-100 text-pink-700 border-pink-300',
    Biology: 'bg-emerald-100 text-emerald-700 border-emerald-300',
    Computer: 'bg-cyan-100 text-cyan-700 border-cyan-300',
    Economics: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    Other: 'bg-gray-100 text-gray-700 border-gray-300',
};

export const DEFAULT_SUBJECTS = [
    'Mathematics',
    'Science',
    'English',
    'History',
    'Geography',
    'Physics',
    'Chemistry',
    'Biology',
    'Computer',
    'Economics',
    'Other',
];

// Notification sound - using a data URL for a simple beep
export const ALARM_SOUND_URL = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSx+zPLTgjMIHm7A7+OZTR8MUKj j8LZkHAU5k9fzzHssBSR3x/DdkU8KFV616OuqVhQKRp/g8r5tIQUsfsvy04IzCB5uwO/jmU0fDFCo4/C2ZBwFOZPX88x7LAUkd8fw3ZFPChVeterrqlYUCkaf4PK+bSEFLH7L8tOCMwgebbzvvGzz/...(truncated for brevity)';

export const STORAGE_KEYS = {
    SESSIONS: 'study_sessions',
    PROGRESS: 'study_progress',
    SETTINGS: 'study_settings',
};

export const SESSION_STATUS = {
    NOT_STARTED: 'not_started',
    IN_PROGRESS: 'in_progress',
    PAUSED: 'paused',
    COMPLETED: 'completed',
};
