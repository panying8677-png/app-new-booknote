import { useState, useEffect, useCallback } from 'react';
import type { TimerStatus, TimerMode, PomodoroTheme } from '@/types/pomodoro';

const DEFAULT_WORK_MINUTES = 25;
const DEFAULT_SHORT_BREAK_MINUTES = 5;
const DEFAULT_LONG_BREAK_MINUTES = 15;

export const usePomodoro = () => {
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(DEFAULT_WORK_MINUTES * 60);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [theme, setTheme] = useState<PomodoroTheme>('dopamine');

  const getDuration = useCallback(() => {
    switch (mode) {
      case 'work':
        return DEFAULT_WORK_MINUTES * 60;
      case 'shortBreak':
        return DEFAULT_SHORT_BREAK_MINUTES * 60;
      case 'longBreak':
        return DEFAULT_LONG_BREAK_MINUTES * 60;
      default:
        return DEFAULT_WORK_MINUTES * 60;
    }
  }, [mode]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (status === 'running' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            setStatus('completed');
            
            if (mode === 'work') {
              const newCompletedSessions = completedSessions + 1;
              setCompletedSessions(newCompletedSessions);
              
              if (newCompletedSessions % 4 === 0) {
                setMode('longBreak');
                setTimeLeft(DEFAULT_LONG_BREAK_MINUTES * 60);
              } else {
                setMode('shortBreak');
                setTimeLeft(DEFAULT_SHORT_BREAK_MINUTES * 60);
              }
            } else {
              setMode('work');
              setTimeLeft(DEFAULT_WORK_MINUTES * 60);
            }
            
            return getDuration();
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [status, timeLeft, mode, completedSessions, getDuration]);

  const start = useCallback(() => {
    setStatus('running');
  }, []);

  const pause = useCallback(() => {
    setStatus('paused');
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setMode('work');
    setTimeLeft(DEFAULT_WORK_MINUTES * 60);
  }, []);

  const skip = useCallback(() => {
    if (mode === 'work') {
      const newCompletedSessions = completedSessions + 1;
      setCompletedSessions(newCompletedSessions);
      
      if (newCompletedSessions % 4 === 0) {
        setMode('longBreak');
        setTimeLeft(DEFAULT_LONG_BREAK_MINUTES * 60);
      } else {
        setMode('shortBreak');
        setTimeLeft(DEFAULT_SHORT_BREAK_MINUTES * 60);
      }
    } else {
      setMode('work');
      setTimeLeft(DEFAULT_WORK_MINUTES * 60);
    }
    setStatus('idle');
  }, [mode, completedSessions]);

  const changeTheme = useCallback((newTheme: PomodoroTheme) => {
    setTheme(newTheme);
  }, []);

  const progress = ((getDuration() - timeLeft) / getDuration()) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return {
    status,
    mode,
    timeLeft,
    completedSessions,
    theme,
    progress,
    minutes,
    seconds,
    start,
    pause,
    reset,
    skip,
    changeTheme,
  };
};