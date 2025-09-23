import React, { useState } from 'react';
import type { Todo } from '@/types/todo';
import { TodoItem } from './TodoItem';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { filterTodos, sortTodos } from '@/services/todoService';
import { List, CheckCircle, Circle, Trash2 } from 'lucide-react';

interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onUpdateTodo: (id: string, updates: Partial<Todo>) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggleTodo,
  onDeleteTodo,
  onUpdateTodo,
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [sortBy, setSortBy] = useState<'createdAt' | 'priority' | 'title'>('createdAt');

  const filteredTodos = filterTodos(todos, filter);
  const sortedTodos = sortTodos(filteredTodos, sortBy);

  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  const clearCompleted = () => {
    const completedIds = todos.filter(todo => todo.completed).map(todo => todo.id);
    completedIds.forEach(id => onDeleteTodo(id));
  };

  if (todos.length === 0) {
    return (
      <Card className="text-center py-12">
        <CardContent>
          <List className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-500 mb-2">暂无待办事项</p>
          <p className="text-sm text-gray-400">开始添加您的第一个任务吧！</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      {/* 过滤和排序控件 */}
      <Card className="mb-4">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">任务列表</CardTitle>
            <div className="text-sm text-gray-600">
              {activeCount} 个待完成 / {completedCount} 个已完成
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 items-center">
            {/* 过滤器 */}
            <div className="flex gap-1">
              <Button
                size="sm"
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                className="flex items-center gap-1"
              >
                <List className="w-3 h-3" />
                全部
              </Button>
              <Button
                size="sm"
                variant={filter === 'active' ? 'default' : 'outline'}
                onClick={() => setFilter('active')}
                className="flex items-center gap-1"
              >
                <Circle className="w-3 h-3" />
                待完成
              </Button>
              <Button
                size="sm"
                variant={filter === 'completed' ? 'default' : 'outline'}
                onClick={() => setFilter('completed')}
                className="flex items-center gap-1"
              >
                <CheckCircle className="w-3 h-3" />
                已完成
              </Button>
            </div>

            {/* 排序器 */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-2 py-1 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="createdAt">按创建时间</option>
              <option value="priority">按优先级</option>
              <option value="title">按标题</option>
            </select>

            {/* 清空已完成 */}
            {completedCount > 0 && (
              <Button
                size="sm"
                variant="destructive"
                onClick={clearCompleted}
                className="ml-auto flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                清空已完成
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 待办事项列表 */}
      <div className="space-y-2">
        {sortedTodos.length === 0 ? (
          <Card className="text-center py-8">
            <CardContent>
              <p className="text-gray-500">
                {filter === 'completed' ? '没有已完成的任务' : 
                 filter === 'active' ? '没有待完成的任务' : '暂无任务'}
              </p>
            </CardContent>
          </Card>
        ) : (
          sortedTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggleTodo}
              onDelete={onDeleteTodo}
              onUpdate={onUpdateTodo}
            />
          ))
        )}
      </div>
    </div>
  );
};