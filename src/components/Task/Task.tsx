import React from 'react';
import { ItemTypes } from '../../constants/dragTypes';
import type { Task as TaskType } from '../../types';
import styles from './Task.module.css';
import { useDrag } from 'react-dnd';

interface TaskProps {
  task: TaskType;
  index: number;
}

export const Task: React.FC<TaskProps> = ({ task, index }) => {
  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.TASK,
    item: { id: task.id, index, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  return (
    <div
      ref={drag as any}
      className={`${styles.taskCard} ${isDragging ? styles.dragging : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Drag task: ${task.content}`}
    >
      <div className={styles.taskContent}>{task.content}</div>
      <div className={styles.taskMeta}>
        <span className={styles.taskId}>#{task.id}</span>
        <span className={`${styles.priority} ${styles[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      <div className={styles.taskDate}>
        Created: {formatDate(task.createdAt)}
      </div>
    </div>
  );
};