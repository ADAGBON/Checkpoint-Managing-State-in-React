# To-Do List App

A React To-Do List application demonstrating state management, component architecture, form validation, and localStorage persistence.

## Features

- **Add tasks** with name, description, priority (low / medium / high), and optional due date
- **Form validation** — both name and description are required before submitting
- **Edit tasks** — click the pencil icon to open a pre-filled edit form
- **Delete tasks** — with a confirmation prompt before removal
- **Complete tasks** — checkbox toggles completion; completed tasks are visually struck through
- **Filter tasks** — view All, Active, or Completed tasks
- **Overdue detection** — tasks past their due date are highlighted in red
- **Persistent storage** — tasks are saved to `localStorage` and restored on reload

## Project Structure

```
src/
  App.js                  # Root component: state management + storage
  App.css                 # Global styles
  components/
    TaskForm.js           # Add / Edit form with validation
    TaskList.js           # Renders the list of TaskItem components
    TaskItem.js           # Single task row with controls
    FilterBar.js          # All / Active / Completed filter buttons
```

## Running Locally

```bash
cd todo-app
npm install   # only needed once
npm start     # opens http://localhost:3000
```

## Tech Stack

- React 18 (hooks: `useState`, `useEffect`)
- CSS (plain, no external UI library)
- `localStorage` for persistence
