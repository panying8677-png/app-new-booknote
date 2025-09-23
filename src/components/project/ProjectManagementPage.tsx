import React, { useState, useEffect } from 'react';
import { ProjectStats } from './ProjectStats';
import { ProjectList } from './ProjectList';
import { NewProjectModal } from './NewProjectModal';
import type { Project } from '@/types/project';
import {
  getProjectsFromStorage,
  saveProjectsToStorage,
  createProject,
  updateProject,
  deleteProject,
  getProjectStats,
} from '@/services/projectService';
import type { CreateProjectData } from '@/types/project';

export const ProjectManagementPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);

  // 加载项目数据
  useEffect(() => {
    const loadProjects = () => {
      const storedProjects = getProjectsFromStorage();
      setProjects(storedProjects);
    };
    loadProjects();
  }, []);

  // 保存项目数据
  const handleSaveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    saveProjectsToStorage(updatedProjects);
  };

  // 创建新项目
  const handleCreateProject = (data: CreateProjectData) => {
    const newProject = createProject(data);
    const updatedProjects = [...projects, newProject];
    handleSaveProjects(updatedProjects);
  };

  // 更新项目
  const handleUpdateProject = (id: string, updates: Partial<Project>) => {
    const updatedProjects = updateProject(projects, id, updates);
    handleSaveProjects(updatedProjects);
  };

  // 删除项目
  const handleDeleteProject = (id: string) => {
    const updatedProjects = deleteProject(projects, id);
    handleSaveProjects(updatedProjects);
  };

  // 获取统计数据
  const stats = getProjectStats(projects);

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      <div className="p-6 lg:p-8">
        <div className="max-w-full mx-auto px-4">
          {/* 页面标题 */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              项目管理
            </h1>
            <p className="text-gray-600">
              跟踪和管理您的所有项目，提高工作效率
            </p>
          </div>

          {/* 统计看板 */}
          <ProjectStats stats={stats} />

          {/* 项目列表 */}
          <ProjectList
            projects={projects}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onNewProject={() => setShowNewProjectModal(true)}
          />
        </div>
      </div>

      {/* 新建项目弹窗 */}
      <NewProjectModal
        isOpen={showNewProjectModal}
        onClose={() => setShowNewProjectModal(false)}
        onSubmit={handleCreateProject}
      />
    </div>
  );
};