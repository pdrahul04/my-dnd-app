export interface Task {
    id: string;
    content: string;
    status: TaskStatus;
    priority: Priority;
    createdAt: Date;
  }
  
  export type TaskStatus = 'todo' | 'inprogress' | 'done';
  export type Priority = 'low' | 'medium' | 'high';
  
  export interface Column {
    id: string;
    title: string;
    status: TaskStatus;
  }
  
  export interface DragItem {
    id: string;
    index: number;
    status: TaskStatus;
  }