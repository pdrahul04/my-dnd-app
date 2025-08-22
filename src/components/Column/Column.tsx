import React from 'react';
import { useDrop } from 'react-dnd';
import { ItemTypes } from '../../constants/dragTypes';
import { Task } from '../Task/Task';
import type { Column as ColumnType, Task as TaskType, DragItem } from '../../types';
import styles from './Column.module.css';

interface ColumnProps {
  column: ColumnType;
  tasks: TaskType[];
  onMoveTask: (taskId: string, newStatus: ColumnType['status']) => void;
}

export const Column: React.FC<ColumnProps> = ({ column, tasks, onMoveTask }) => {
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: ItemTypes.TASK,
    drop: (item: DragItem) => {
      if (item.status !== column.status) {
        onMoveTask(item.id, column.status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  const getStatusColor = (status: ColumnType['status']) => {
    switch (status) {
      case 'todo':
        return '#ef4444';
      case 'inprogress':
        return '#f59e0b';
      case 'done':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  return (
    <div
      ref={drop as any}
      className={`${styles.column} ${isOver && canDrop ? styles.dropTarget : ''}`}
    >
      <div 
        className={styles.columnHeader}
        style={{ borderTopColor: getStatusColor(column.status) }}
      >
        <h2 className={styles.columnTitle}>{column.title}</h2>
        <span className={styles.taskCount}>{tasks.length}</span>
      </div>
      
      <div className={styles.taskList}>
        {tasks.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No tasks yet</p>
            <span>Drop tasks here</span>
          </div>
        ) : (
          tasks.map((task, index) => (
            <Task key={task.id} task={task} index={index} />
          ))
        )}
      </div>
    </div>
  );
};