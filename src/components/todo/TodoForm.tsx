import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Todo } from '@/types/todo';

interface TodoFormProps {
  onAddTodo: (title: string, description: string, priority: Todo['priority']) => void;
}

export const TodoForm: React.FC<TodoFormProps> = ({ onAddTodo }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Todo['priority']>('medium');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddTodo(title.trim(), description.trim(), priority);
      setTitle('');
      setDescription('');
      setPriority('medium');
      setIsExpanded(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey && title.trim()) {
      handleSubmit(e);
    }
  };

  return (
    <Card className="mb-4">
      <CardContent className="p-4">
        <form onSubmit={handleSubmit}>
          <div className="flex gap-2">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="添加新任务..."
              className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button type="submit" disabled={!title.trim()}>
              添加
            </Button>
          </div>

          {isExpanded && (
            <div className="mt-3 space-y-3">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="任务描述（可选）..."
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={2}
              />
              
              <div className="flex gap-4 items-center">
                <label className="text-sm font-medium">优先级:</label>
                <div className="flex gap-2">
                  {(['low', 'medium', 'high'] as const).map((p) => (
                    <label key={p} className="flex items-center gap-1">
                      <input
                        type="radio"
                        name="priority"
                        value={p}
                        checked={priority === p}
                        onChange={() => setPriority(p)}
                        className="sr-only"
                      />
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          priority === p
                            ? p === 'low'
                              ? 'bg-green-100 text-green-800'
                              : p === 'medium'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {p === 'low' ? '低' : p === 'medium' ? '中' : '高'}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="mt-2 text-sm text-gray-500">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-600 hover:underline"
            >
              {isExpanded ? '收起' : '展开高级选项'}
            </button>
            {isExpanded && (
              <span className="ml-2">Ctrl+Enter 快速添加</span>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};