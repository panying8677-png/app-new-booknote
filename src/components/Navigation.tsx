import React from 'react';
import { Button } from '@/components/ui/button';
import { Notebook, CheckSquare, Brain, Clock, FolderOpen } from 'lucide-react';
import type { PageType } from '@/types/chat';

interface NavigationProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const pageConfigs = {
    notes: {
      icon: Notebook,
      label: '记事本',
      color: 'text-blue-600'
    },
    todos: {
      icon: CheckSquare,
      label: '待办事项',
      color: 'text-green-600'
    },
    chat: {
      icon: Brain,
      label: 'AI对话',
      color: 'text-purple-600'
    },
    pomodoro: {
      icon: Clock,
      label: '番茄钟',
      color: 'text-red-600'
    },
    projects: {
      icon: FolderOpen,
      label: '项目管理',
      color: 'text-indigo-600'
    }
  };

  return (
    <div className="border-b bg-white shadow-sm">
      <div className="px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-purple-600" />
              <div className="text-xl font-bold text-gray-900">AI原生应用</div>
            </div>
            
            <nav className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              {Object.entries(pageConfigs).map(([page, config]) => {
                const Icon = config.icon;
                return (
                  <Button
                    key={page}
                    size="sm"
                    variant={currentPage === page ? 'default' : 'ghost'}
                    onClick={() => onPageChange(page as PageType)}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded-md transition-all
                      ${currentPage === page 
                        ? 'bg-white shadow-sm text-gray-900' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 ${currentPage === page ? config.color : ''}`} />
                    {config.label}
                  </Button>
                );
              })}
            </nav>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>{pageConfigs[currentPage].label}</span>
          </div>
        </div>
      </div>
    </div>
  );
};