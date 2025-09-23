export interface Project {
  id: string;
  title: string;
  description: string;
  status: '进行中' | '已完成' | '搁置';
  priority: 'high' | 'medium' | 'low';
  progress: number; // 0-100
  dueDate: string; // ISO日期格式
  createdAt: string;
  updatedAt: string;
}

export interface ProjectStats {
  total: number;
  inProgress: number;
  dueSoon: number; // 7天内到期
  completed: number;
}

export type ProjectStatus = '进行中' | '已完成' | '搁置';
export type ProjectPriority = 'high' | 'medium' | 'low';

export interface CreateProjectData {
  title: string;
  description: string;
  priority: ProjectPriority;
  dueDate: string;
}

export interface UpdateProjectData extends Partial<CreateProjectData> {
  status?: ProjectStatus;
  progress?: number;
}