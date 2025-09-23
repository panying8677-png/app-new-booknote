import React, { useState, useEffect } from 'react';
import type { Todo } from '@/types/todo';
import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';
import { 
  getTodosFromStorage, 
  saveTodosToStorage, 
  createTodo, 
  updateTodo, 
  deleteTodo, 
  toggleTodo 
} from '@/services/todoService';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckSquare } from 'lucide-react';

export const TodoPage: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTodos = () => {
      const storedTodos = getTodosFromStorage();
      setTodos(storedTodos);
      setIsLoading(false);
    };
    loadTodos();
  }, []);

  const handleSaveTodos = (updatedTodos: Todo[]) => {
    setTodos(updatedTodos);
    saveTodosToStorage(updatedTodos);
  };

  const handleAddTodo = (title: string, description: string, priority: Todo['priority']) => {
    const newTodo = createTodo(title, description, priority);
    const updatedTodos = [...todos, newTodo];
    handleSaveTodos(updatedTodos);
  };

  const handleToggleTodo = (id: string) => {
    const updatedTodos = toggleTodo(todos, id);
    handleSaveTodos(updatedTodos);
  };

  const handleUpdateTodo = (id: string, updates: Partial<Todo>) => {
    const updatedTodos = updateTodo(todos, id, updates);
    handleSaveTodos(updatedTodos);
  };

  const handleDeleteTodo = (id: string) => {
    const updatedTodos = deleteTodo(todos, id);
    handleSaveTodos(updatedTodos);
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <CheckSquare className="w-8 h-8 mx-auto mb-4 text-gray-400 animate-pulse" />
          <p className="text-gray-500">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 bg-white overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckSquare className="w-5 h-5" />
              待办事项管理
            </CardTitle>
          </CardHeader>
        </Card>

        <div className="space-y-6">
          <TodoForm onAddTodo={handleAddTodo} />
          <TodoList
            todos={todos}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
            onUpdateTodo={handleUpdateTodo}
          />
        </div>
      </div>
    </div>
  );
};