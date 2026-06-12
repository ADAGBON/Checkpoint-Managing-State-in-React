import React, { useState, useEffect } from 'react';

/**
 * TaskForm — handles both adding new tasks and editing existing ones.
 * Validates that name and description are non-empty before submitting.
 */
function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState({});

  // Pre-fill form when an editing task is provided
  useEffect(() => {
    if (editingTask) {
      setName(editingTask.name);
      setDescription(editingTask.description);
      setPriority(editingTask.priority || 'medium');
      setDueDate(editingTask.dueDate || '');
      setErrors({});
    } else {
      setName('');
      setDescription('');
      setPriority('medium');
      setDueDate('');
      setErrors({});
    }
  }, [editingTask]);

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Task name is required.';
    if (!description.trim()) newErrors.description = 'Description is required.';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({ name: name.trim(), description: description.trim(), priority, dueDate });
    setName('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
    setErrors({});
  };

  const isEditing = Boolean(editingTask);

  return (
    <form className={`task-form ${isEditing ? 'task-form--editing' : ''}`} onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">{isEditing ? 'Edit Task' : 'Add New Task'}</h2>

      <div className="form-group">
        <label htmlFor="task-name">Task Name *</label>
        <input
          id="task-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter task name"
          className={errors.name ? 'input-error' : ''}
        />
        {errors.name && <span className="error-msg">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="task-desc">Description *</label>
        <textarea
          id="task-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter task description"
          rows={3}
          className={errors.description ? 'input-error' : ''}
        />
        {errors.description && <span className="error-msg">{errors.description}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="task-due">Due Date</label>
          <input
            id="task-due"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Update Task' : 'Add Task'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
