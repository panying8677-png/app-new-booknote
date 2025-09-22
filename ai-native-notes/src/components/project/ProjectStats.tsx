import React from 'react';
import { StatCard } from './StatCard';
import type { ProjectStats as ProjectStatsType } from '@/types/project';
import { 
  FolderOpen, 
  Clock, 
  AlertTriangle, 
  CheckCircle 
} from 'lucide-react';

interface ProjectStatsProps {
  stats: ProjectStatsType;
}

export const ProjectStats: React.FC<ProjectStatsProps> = ({ stats }) => {
  const statCards = [
    {
      title: '总项目数',
      value: stats.total,
      icon: <FolderOpen className="w-8 h-8" />,
      color: 'blue' as const,
    },
    {
      title: '进行中',
      value: stats.inProgress,
      icon: <Clock className="w-8 h-8" />,
      color: 'orange' as const,
    },
    {
      title: '即将到期',
      value: stats.dueSoon,
      icon: <AlertTriangle className="w-8 h-8" />,
      color: 'red' as const,
    },
    {
      title: '已完成',
      value: stats.completed,
      icon: <CheckCircle className="w-8 h-8" />,
      color: 'green' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((card, index) => (
        <StatCard
          key={index}
          title={card.title}
          value={card.value}
          icon={card.icon}
          color={card.color}
        />
      ))}
    </div>
  );
};