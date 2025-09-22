export interface PomodoroSession {
  id: string;
  startTime: string;
  endTime: string;
  duration: number;
  completed: boolean;
}

export interface PomodoroSettings {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  sessionsUntilLongBreak: number;
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
}

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';
export type TimerMode = 'work' | 'shortBreak' | 'longBreak';
export type PomodoroTheme = 'dopamine' | 'minimal' | 'candy';