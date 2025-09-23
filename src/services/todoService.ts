import type { Todo } from '@/types/todo';

const STORAGE_KEY = 'ai-native-todos';

export const getTodosFromStorage = (): Todo[] => {
  try {
    const storedTodos = localStorage.getItem(STORAGE_KEY);
    return storedTodos ? JSON.parse(storedTodos) : [];
  } catch (error) {
    console.error('Error loading todos from localStorage:', error);
    return [];
  }
};

export const saveTodosToStorage = (todos: Todo[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos to localStorage:', error);
  }
};

export const createTodo = (title: string, description?: string, priority: Todo['priority'] = 'medium'): Todo => {
  const newTodo: Todo = {
    id: crypto.randomUUID(),
    title,
    description,
    completed: false,
    priority,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return newTodo;
};

export const updateTodo = (todos: Todo[], todoId: string, updates: Partial<Todo>): Todo[] => {
  return todos.map(todo =>
    todo.id === todoId
      ? { ...todo, ...updates, updatedAt: new Date().toISOString() }
      : todo
  );
};

export const deleteTodo = (todos: Todo[], todoId: string): Todo[] => {
  return todos.filter(todo => todo.id !== todoId);
};

export const toggleTodo = (todos: Todo[], todoId: string): Todo[] => {
  return todos.map(todo =>
    todo.id === todoId
      ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
      : todo
  );
};

export const filterTodos = (todos: Todo[], filter: 'all' | 'active' | 'completed'): Todo[] => {
  switch (filter) {
    case 'active':
      return todos.filter(todo => !todo.completed);
    case 'completed':
      return todos.filter(todo => todo.completed);
    default:
      return todos;
  }
};

export const sortTodos = (todos: Todo[], sortBy: 'createdAt' | 'priority' | 'title'): Todo[] => {
  return [...todos].sort((a, b) => {
    switch (sortBy) {
      case 'createdAt':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });
};