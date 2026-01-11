import { useRef, useEffect } from 'react';
import audio from "../assets/audio.mp3"
export const useAlarm = () => {
    const audioRef = useRef(null);

    useEffect(() => {
        // Create a simple alarm sound using Web Audio API
        audioRef.current = new Audio();
        // Using a simple notification sound - in production, you'd want to include a proper audio file
        // For now, we'll use the default system sound
        audioRef.current.src = audio;
        audioRef.current.volume = 0.5;
        audioRef.current.load();
    }, []);

    const playAlarm = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(err => {
                console.error('Error playing alarm:', err);
            });
        }
    };

    const stopAlarm = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
    };

    return { playAlarm, stopAlarm };
};
