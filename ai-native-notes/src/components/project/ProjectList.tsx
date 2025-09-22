import React from 'react';
import { ProjectCard } from './ProjectCard';
import type { Project } from '@/types/project';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProjectListProps {
  projects: Project[];
  onUpdateProject: (id: string, updates: Partial<Project>) => void;
  onDeleteProject: (id: string) => void;
  onNewProject: () => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  onUpdateProject,
  onDeleteProject,
  onNewProject,
}) => {
  const getPriorityOrder = (priority: Project['priority']) => {
    switch (priority) {
      case 'high': return 3;
      case 'medium': return 2;
      case 'low': return 1;
      default: return 0;
    }
  };

  const getStatusOrder = (status: Project['status']) => {
    switch (status) {
      case '进行中': return 3;
      case '搁置': return 1;
      case '已完成': return 0;
      default: return 0;
    }
  };

  // 排序：先按状态（进行中优先），再按优先级（高优先）
  const sortedProjects = [...projects].sort((a, b) => {
    const statusDiff = getStatusOrder(b.status) - getStatusOrder(a.status);
    if (statusDiff !== 0) return statusDiff;
    return getPriorityOrder(b.priority) - getPriorityOrder(a.priority);
  });

  if (projects.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">还没有项目</h3>
          <p className="text-gray-600 mb-6">创建您的第一个项目，开始高效管理您的工作</p>
          <Button onClick={onNewProject} size="lg" className="rounded-xl">
            <Plus className="w-5 h-5 mr-2" />
            创建新项目
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 项目头部 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">我的项目</h2>
          <p className="text-gray-600">共 {projects.length} 个项目</p>
        </div>
        <Button onClick={onNewProject} className="rounded-xl">
          <Plus className="w-5 h-5 mr-2" />
          新建项目
        </Button>
      </div>

      {/* 项目网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {sortedProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onUpdate={onUpdateProject}
            onDelete={onDeleteProject}
          />
        ))}
      </div>
    </div>
  );
};