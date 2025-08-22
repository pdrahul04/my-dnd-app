import { useState, useCallback, useEffect } from 'react';
import type { Task, TaskStatus, Priority } from '../types';
import { loadTasksFromStorage, saveTasksToStorage } from '../utils/localStorage';

const initialTasks: Task[] = [
  {
    id: '1',
    content: 'Learn React DnD fundamentals',
    status: 'todo',
    priority: 'high',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    content: 'Implement drag and drop functionality',
    status: 'todo',
    priority: 'medium',
    createdAt: new Date('2024-01-02'),
  },
  {
    id: '3',
    content: 'Style components with CSS modules',
    status: 'inprogress',
    priority: 'high',
    createdAt: new Date('2024-01-03'),
  },
  {
    id: '4',
    content: 'Add TypeScript type safety',
    status: 'inprogress',
    priority: 'low',
    createdAt: new Date('2024-01-04'),
  },
  {
    id: '5',
    content: 'Test application functionality',
    status: 'done',
    priority: 'medium',
    createdAt: new Date('2024-01-05'),
  },
  {
    id: '6',
    content: 'Deploy to production',
    status: 'done',
    priority: 'low',
    createdAt: new Date('2024-01-06'),
  },
];

export const useTasks = () => {
  // Load initial state from localStorage or use default
  const [tasks, setTasks] = useState<Task[]>(() => {
    const storedTasks = loadTasksFromStorage();
    return storedTasks || initialTasks;
  });

  // Save to localStorage whenever tasks change
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const moveTask = useCallback((taskId: string, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  }, []);

  const getTasksByStatus = useCallback((status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  }, [tasks]);

  const addTask = useCallback((content: string, priority: Priority = 'medium') => {
    const newTask: Task = {
      id: Date.now().toString(),
      content,
      status: 'todo',
      priority,
      createdAt: new Date(),
    };
    setTasks(prev => [...prev, newTask]);
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }, []);

  const updateTask = useCallback((taskId: string, updates: Partial<Task>) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, ...updates }
          : task
      )
    );
  }, []);

  const resetTasks = useCallback(() => {
    setTasks(initialTasks);
  }, []);

  return {
    tasks,
    moveTask,
    getTasksByStatus,
    addTask,
    deleteTask,
    updateTask,
    resetTasks,
  };
};