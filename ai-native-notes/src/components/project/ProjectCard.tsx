import React from 'react';
import type { Project } from '@/types/project';
import { Calendar, Clock, Flag, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { isDueSoon } from '@/services/projectService';

interface ProjectCardProps {
  project: Project;
  onUpdate: (id: string, updates: Partial<Project>) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  high: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-600',
    badge: 'bg-red-100 text-red-700',
  },
  medium: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-600',
    badge: 'bg-orange-100 text-orange-700',
  },
  low: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-600',
    badge: 'bg-green-100 text-green-700',
  },
};

const statusColors = {
  '进行中': 'bg-blue-100 text-blue-700',
  '已完成': 'bg-green-100 text-green-700',
  '搁置': 'bg-gray-100 text-gray-700',
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onUpdate,
  onDelete,
}) => {
  const priority = priorityColors[project.priority];
  const isOverdue = new Date(project.dueDate) < new Date() && project.status !== '已完成';
  const shouldShowDueWarning = isDueSoon(project.dueDate) || isOverdue;

  const handleStatusChange = (newStatus: Project['status']) => {
    onUpdate(project.id, { status: newStatus });
  };


  return (
    <div className={`${priority.bg} ${priority.border} rounded-2xl p-6 border shadow-sm hover:shadow-md transition-all duration-200 group`}>
      {/* 卡片头部 */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">
            {project.description}
          </p>
        </div>
        
        {/* 操作菜单 */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => handleStatusChange('进行中')}>
              标记为进行中
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange('已完成')}>
              标记为已完成
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleStatusChange('搁置')}>
              标记为搁置
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={() => onDelete(project.id)}
              className="text-red-600"
            >
              删除项目
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* 状态标签 */}
      <div className="flex items-center gap-2 mb-4">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[project.status]}`}>
          {project.status}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${priority.badge}`}>
          <Flag className="w-3 h-3 inline mr-1" />
          {project.priority === 'high' ? '高' : project.priority === 'medium' ? '中' : '低'}优先级
        </span>
      </div>

      {/* 进度条 */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">进度</span>
          <span className="text-sm font-semibold text-gray-900">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {/* 截止日期 */}
      <div className={`flex items-center text-sm ${shouldShowDueWarning ? 'text-red-600' : 'text-gray-500'}`}>
        <Calendar className="w-4 h-4 mr-1" />
        截止日期: {new Date(project.dueDate).toLocaleDateString('zh-CN')}
        {shouldShowDueWarning && (
          <Clock className="w-4 h-4 ml-2" />
        )}
      </div>
    </div>
  );
};