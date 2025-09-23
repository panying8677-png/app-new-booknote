import React from 'react';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { usePomodoro } from '@/hooks/usePomodoro';
import { CircularProgress } from './CircularProgress';
import { ThemePalette } from './ThemePalette';
import { themes } from './themes';

export const PomodoroPage: React.FC = () => {
  const {
    status,
    mode,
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
  } = usePomodoro();

  const currentTheme = themes[theme];

  const handleStartPause = () => {
    if (status === 'running') {
      pause();
    } else {
      start();
    }
  };

  const formatTime = (mins: number, secs: number) => {
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getModeText = () => {
    switch (mode) {
      case 'work':
        return '专注时间';
      case 'shortBreak':
        return '短休息';
      case 'longBreak':
        return '长休息';
      default:
        return '';
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${currentTheme.bgGradient} transition-all duration-500`}>
      <ThemePalette currentTheme={theme} onThemeChange={changeTheme} />
      
      <div className="text-center">
        <div className="relative mb-8">
          <CircularProgress 
            progress={progress} 
            theme={theme}
            className={`${currentTheme.glowEffect} rounded-full`}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`text-6xl font-bold ${currentTheme.textColor} mb-2`}>
              {formatTime(minutes, seconds)}
            </div>
            <div className={`text-lg ${currentTheme.accentColor} font-medium`}>
              {getModeText()}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className={`text-sm ${currentTheme.textColor} opacity-80`}>
            已完成 {completedSessions} 个番茄钟
          </div>
          
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handleStartPause}
              className={`
                px-8 py-3 rounded-full text-lg font-semibold transition-all duration-200 transform hover:scale-105
                ${currentTheme.buttonStyle}
                ${currentTheme.textColor}
              `}
            >
              <div className="flex items-center gap-2">
                {status === 'running' ? (
                  <><Pause className="w-5 h-5" /> 暂停</>
                ) : (
                  <><Play className="w-5 h-5" /> 开始</>
                )}
              </div>
            </button>
            
            <button
              onClick={reset}
              className={`
                p-3 rounded-full transition-all duration-200 hover:scale-105
                ${currentTheme.buttonStyle}
                ${currentTheme.textColor}
              `}
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            
            <button
              onClick={skip}
              className={`
                p-3 rounded-full transition-all duration-200 hover:scale-105
                ${currentTheme.buttonStyle}
                ${currentTheme.textColor}
              `}
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};