import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import './App.css';

const STORAGE_KEY = 'todo_app_tasks';

function App() {
  // Load tasks from localStorage on first render
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all'); // all | active | completed

  // Persist tasks to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (id, taskData) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...taskData } : t))
    );
    setEditingTask(null);
  };

  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>To-Do List</h1>
        <p className="subtitle">
          {remaining} task{remaining !== 1 ? 's' : ''} remaining
        </p>
      </header>

      <main className="app-main">
        <TaskForm
          onSubmit={
            editingTask
              ? (data) => updateTask(editingTask.id, data)
              : addTask
          }
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <FilterBar filter={filter} onFilterChange={setFilter} />

        <TaskList
          tasks={filteredTasks}
          onToggleComplete={toggleComplete}
          onEdit={setEditingTask}
          onDelete={deleteTask}
        />
      </main>
    </div>
  );
}

export default App;
