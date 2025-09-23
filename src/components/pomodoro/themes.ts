import type { PomodoroTheme } from '@/types/pomodoro';

export interface ThemeConfig {
  name: string;
  bgGradient: string;
  textColor: string;
  accentColor: string;
  progressColor: string;
  buttonStyle: string;
  shadowColor: string;
  glowEffect: string;
}

export const themes: Record<PomodoroTheme, ThemeConfig> = {
  dopamine: {
    name: '多巴胺',
    bgGradient: 'bg-gradient-to-br from-pink-500 via-orange-400 to-yellow-300',
    textColor: 'text-white',
    accentColor: 'text-yellow-200',
    progressColor: 'url(#dopamine-gradient)',
    buttonStyle: 'bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30',
    shadowColor: 'shadow-pink-500/25',
    glowEffect: 'shadow-[0_0_30px_rgba(255,190,11,0.3)]',
  },
  minimal: {
    name: '极简',
    bgGradient: 'bg-gray-50',
    textColor: 'text-gray-900',
    accentColor: 'text-blue-600',
    progressColor: 'url(#minimal-gradient)',
    buttonStyle: 'bg-gray-900 text-white hover:bg-gray-800',
    shadowColor: 'shadow-gray-200',
    glowEffect: 'shadow-lg',
  },
  candy: {
    name: '糖果色',
    bgGradient: 'bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400',
    textColor: 'text-white',
    accentColor: 'text-purple-200',
    progressColor: 'url(#candy-gradient)',
    buttonStyle: 'bg-white/25 backdrop-blur-sm border border-white/40 hover:bg-white/35',
    shadowColor: 'shadow-purple-500/25',
    glowEffect: 'shadow-[0_0_25px_rgba(168,85,247,0.3)]',
  },
};

export const gradients = {
  dopamine: {
    id: 'dopamine-gradient',
    colors: [
      { offset: '0%', color: '#FF006E' },
      { offset: '50%', color: '#FB5607' },
      { offset: '100%', color: '#FFBE0B' },
    ],
  },
  minimal: {
    id: 'minimal-gradient',
    colors: [
      { offset: '0%', color: '#3B82F6' },
      { offset: '100%', color: '#1E40AF' },
    ],
  },
  candy: {
    id: 'candy-gradient',
    colors: [
      { offset: '0%', color: '#A855F7' },
      { offset: '50%', color: '#EC4899' },
      { offset: '100%', color: '#3B82F6' },
    ],
  },
};