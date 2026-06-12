import React from 'react';

const PRIORITY_LABELS = { low: 'Low', medium: 'Medium', high: 'High' };

/**
 * TaskItem — renders a single task row with complete/edit/delete controls.
 * Completed tasks receive a visual strike-through class.
 */
function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  const isOverdue =
    task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

  return (
    <li className={`task-item ${task.completed ? 'task-item--completed' : ''} priority-${task.priority || 'medium'}`}>
      <div className="task-check">
        <input
          type="checkbox"
          id={`task-${task.id}`}
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        />
      </div>

      <label htmlFor={`task-${task.id}`} className="task-content">
        <span className="task-name">{task.name}</span>
        <span className="task-description">{task.description}</span>
        <span className="task-meta">
          <span className={`priority-badge priority-badge--${task.priority || 'medium'}`}>
            {PRIORITY_LABELS[task.priority] || 'Medium'}
          </span>
          {task.dueDate && (
            <span className={`due-date ${isOverdue ? 'due-date--overdue' : ''}`}>
              Due: {task.dueDate}
              {isOverdue && ' (Overdue)'}
            </span>
          )}
        </span>
      </label>

      <div className="task-actions">
        <button
          className="btn btn-icon btn-edit"
          onClick={() => onEdit(task)}
          aria-label="Edit task"
          disabled={task.completed}
        >
          ✏️
        </button>
        <button
          className="btn btn-icon btn-delete"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
