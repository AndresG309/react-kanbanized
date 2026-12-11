# Kanbanized

A small Kanban board built with React and TypeScript as a hands-on learning project. I started it while following React tutorials, then explored the parts I was curious about, especially how drag-and-drop interactions can be put together in the browser.

The board is made up of columns and sticky-note-style tasks. You can move tasks between columns, reorder them, edit their text and description, add columns and tasks, and drop a task onto the trash can to remove it. Board and task data is saved in the browser's `localStorage`, so it remains available when you revisit the app in the same browser.

## What I was learning

- Building a React interface from reusable components and managing it with state and effects.
- Modeling board and task data with TypeScript.
- Using the browser's native HTML drag-and-drop events and `DataTransfer` to move tasks.
- Showing drop-position indicators to insert tasks in a chosen place.
- Persisting and restoring client-side state with `localStorage`.
- Adding page navigation with React Router and styling with Tailwind CSS.

## Built with

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router

## Run it locally

You'll need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The project board starts empty in a fresh browser; choose **Cargar Defaults** to load the sample columns and tasks. Changes are saved in that browser's local storage.

To create a production build or check the code with ESLint:

```bash
npm run build
npm run lint
```

## Project structure

```text
src/
  components/  Board, task, editor, drop indicators, and trash can
  helpers/     TypeScript types and sample board/task data
  pages/       Home, project, login, and register routes
  App.tsx      Application routes
  main.tsx     React entry point and router setup
```

## Current scope

This is an early learning prototype, not a finished task-management service. The login and registration pages are placeholders; there is no authentication or backend. Board and task data lives only in the current browser's local storage.
