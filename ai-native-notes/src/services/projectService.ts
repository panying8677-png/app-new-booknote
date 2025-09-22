import type { Project, ProjectStats, CreateProjectData, UpdateProjectData } from '@/types/project';

const PROJECT_STORAGE_KEY = 'ai-native-projects';

// 获取项目列表
export const getProjectsFromStorage = (): Project[] => {
  try {
    const storedProjects = localStorage.getItem(PROJECT_STORAGE_KEY);
    return storedProjects ? JSON.parse(storedProjects) : [];
  } catch (error) {
    console.error('Error loading projects from localStorage:', error);
    return [];
  }
};

// 保存项目列表
export const saveProjectsToStorage = (projects: Project[]): void => {
  try {
    localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(projects));
  } catch (error) {
    console.error('Error saving projects to localStorage:', error);
  }
};

// 创建新项目
export const createProject = (data: CreateProjectData): Project => {
  const newProject: Project = {
    id: crypto.randomUUID(),
    title: data.title,
    description: data.description,
    priority: data.priority,
    dueDate: data.dueDate,
    status: '进行中',
    progress: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return newProject;
};

// 更新项目
export const updateProject = (
  projects: Project[],
  projectId: string,
  updates: UpdateProjectData
): Project[] => {
  return projects.map(project =>
    project.id === projectId
      ? { ...project, ...updates, updatedAt: new Date().toISOString() }
      : project
  );
};

// 删除项目
export const deleteProject = (projects: Project[], projectId: string): Project[] => {
  return projects.filter(project => project.id !== projectId);
};

// 判断是否即将到期（7天内）
export const isDueSoon = (dueDate: string): boolean => {
  const now = new Date();
  const due = new Date(dueDate);
  const daysUntilDue = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return daysUntilDue >= 0 && daysUntilDue <= 7;
};

// 获取统计数据
export const getProjectStats = (projects: Project[]): ProjectStats => {
  const total = projects.length;
  const inProgress = projects.filter(p => p.status === '进行中').length;
  const completed = projects.filter(p => p.status === '已完成').length;
  const dueSoon = projects.filter(p => p.status === '进行中' && isDueSoon(p.dueDate)).length;

  return {
    total,
    inProgress,
    completed,
    dueSoon,
  };
};

// 添加项目到存储
export const addProject = (project: Project): void => {
  const projects = getProjectsFromStorage();
  const updatedProjects = [...projects, project];
  saveProjectsToStorage(updatedProjects);
};

// 获取单个项目
export const getProjectById = (projectId: string): Project | null => {
  const projects = getProjectsFromStorage();
  return projects.find(p => p.id === projectId) || null;
};