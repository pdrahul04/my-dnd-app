import React from 'react';
import { DndProvider } from 'react-dnd';
import { Column } from '../Column/Column';
import { useTasks } from '../../hooks/useTasks';
import type { Column as ColumnType } from '../../types';
import styles from './Board.module.css';
import { HTML5Backend } from 'react-dnd-html5-backend';

const columns: ColumnType[] = [
  { id: 'todo', title: 'To Do', status: 'todo' },
  { id: 'inprogress', title: 'In Progress', status: 'inprogress' },
  { id: 'done', title: 'Done', status: 'done' },
];

export const Board: React.FC = () => {
  const { tasks, moveTask, getTasksByStatus } = useTasks();

  const totalTasks = tasks.length;
  const completedTasks = getTasksByStatus('done').length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <DndProvider backend={HTML5Backend}>
      <div className={styles.boardContainer}>
        <header className={styles.header}>
          <h1 className={styles.title}>Project Board</h1>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>{totalTasks}</span>
              <span className={styles.statLabel}>Total Tasks</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{completedTasks}</span>
              <span className={styles.statLabel}>Completed</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>{Math.round(progressPercentage)}%</span>
              <span className={styles.statLabel}>Progress</span>
            </div>
          </div>
        </header>

        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className={styles.board}>
          {columns.map(column => (
            <Column
              key={column.id}
              column={column}
              tasks={getTasksByStatus(column.status)}
              onMoveTask={moveTask}
            />
          ))}
        </div>
      </div>
    </DndProvider>
  );
};