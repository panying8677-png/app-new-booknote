import React from 'react';
import { Palette } from 'lucide-react';
import type { PomodoroTheme } from '@/types/pomodoro';
import { themes } from './themes';

interface ThemePaletteProps {
  currentTheme: PomodoroTheme;
  onThemeChange: (theme: PomodoroTheme) => void;
}

export const ThemePalette: React.FC<ThemePaletteProps> = ({
  currentTheme,
  onThemeChange,
}) => {
  const themeEntries = Object.entries(themes) as [PomodoroTheme, typeof themes[PomodoroTheme]][];

  return (
    <div className="absolute top-4 right-4 z-10">
      <div className="group relative">
        <button className="p-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 transition-all duration-200">
          <Palette className="w-5 h-5 text-white" />
        </button>
        
        <div className="absolute top-full right-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-2 shadow-xl">
            {themeEntries.map(([key, theme]) => (
              <button
                key={key}
                onClick={() => onThemeChange(key)}
                className={`
                  flex items-center gap-3 w-full px-3 py-2 rounded-md text-left transition-all duration-200
                  ${currentTheme === key 
                    ? 'bg-white/20 text-white' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <div className={`w-4 h-4 rounded-full ${theme.bgGradient} ${theme.shadowColor}`} />
                <span className="text-sm font-medium">{theme.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};