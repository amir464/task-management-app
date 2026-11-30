# Task Management App

A responsive, single-user task management application built with React
and Vite. It helps users create, organize, search, prioritize, and track
tasks through Kanban and list views. Task data and the selected
appearance theme are stored locally in the browser.

## Features

### All Tasks

- Create tasks with a title, description, status, priority, and optional
  due date.
- View active tasks in Kanban or List mode.
- Move tasks between **To Do**, **In Progress**, and **Completed** using
  drag and drop in the Kanban view.
- Search task titles and descriptions from the header.
- Filter tasks by status using the sidebar filters.
- View task statistics and open the task details modal to edit task
  information.

### My Tasks

- View all active tasks in a dedicated list.
- Use the header search to find tasks by title or description.
- Sort tasks by due date, priority, title, or most recently updated.
- Open a task in the details modal to view or edit it.
- Move a task to Trash.

> This is a single-user application. The current task model does not
> include an owner or assignee field, so **My Tasks** displays all
> active tasks rather than tasks assigned to a specific user.

### Important

- View active tasks marked as important.
- Open a task in the details modal.
- Remove the important flag or move a task to Trash.

### Trash

- View tasks that have been soft-deleted.
- Restore a task to the active task list.
- Permanently delete a task.

### Shared with Me

- Includes a **Coming Soon** page as a visual placeholder.
- Task sharing, invitations, permissions, and collaboration are not
  implemented.

### Appearance and layout

- Light and Dark themes.
- Save the selected theme in browser `localStorage`.
- Responsive layout with a collapsible sidebar for smaller screens.
- Component-scoped styling with CSS Modules.

## Technology Stack

| Technology             | Purpose                                 |
| ---------------------- | --------------------------------------- |
| React 19               | UI components and application state     |
| React DOM 19           | Rendering React in the browser          |
| React Router DOM 7     | Client-side routing                     |
| Vite 8                 | Development server and production build |
| CSS Modules            | Component-scoped styling                |
| Lucide React           | Interface icons                         |
| React Context API      | Shared task and theme state             |
| Custom React Hooks     | Task logic and context access           |
| Browser `localStorage` | Local task and theme persistence        |
| ESLint                 | Static code linting                     |

The application is written in JavaScript and JSX.

## Requirements

- Node.js **20.19+** or **22.12+** (Vite 8 requirement)
- npm
- A modern web browser

## Installation and Run

1.  Clone the repository or download the project.

2.  Open a terminal in the project root.

3.  Install the dependencies using the lockfile:

    ```bash
    npm ci
    ```

4.  Start the development server:

    ```bash
    npm run dev
    ```

5.  Open the local URL printed by Vite in your terminal.

### Available scripts

| Command           | Description                            |
| ----------------- | -------------------------------------- |
| `npm run dev`     | Start the Vite development server      |
| `npm run build`   | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally   |
| `npm run lint`    | Run ESLint                             |

## Project Structure

```text
task-management-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   └── images/
│   ├── components/
│   │   ├── dashboard/
│   │   │   └── RecentTasks.jsx
│   │   ├── layout/
│   │   │   ├── sidebar/
│   │   │   ├── Header.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   └── Sidebar.jsx
│   │   └── tasks/
│   │       ├── AddTaskModal.jsx
│   │       ├── AllTasksStats.jsx
│   │       └── TaskDetailsModal.jsx
│   ├── context/
│   │   ├── TasksContext.jsx
│   │   ├── TasksProvider.jsx
│   │   ├── ThemeContext.jsx
│   │   └── ThemeProvider.jsx
│   ├── data/
│   │   └── tasks.json
│   ├── hooks/
│   │   ├── useTasks.js
│   │   ├── useTasksContext.js
│   │   └── useTheme.js
│   ├── pages/
│   │   ├── AllTasks.jsx
│   │   ├── ImportantTasks.jsx
│   │   ├── MyTasks.jsx
│   │   ├── NotFound.jsx
│   │   ├── SharedTasks.jsx
│   │   └── Trash.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── styles/
│   │   ├── global.css
│   │   └── variables.css
│   ├── utils/
│   │   ├── storage.js
│   │   └── task.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Directory responsibilities

| Path                            | Responsibility                                                            |
| ------------------------------- | ------------------------------------------------------------------------- |
| `src/assets`                    | Local fonts and image assets                                              |
| `src/components/dashboard`      | Kanban/List task workspace                                                |
| `src/components/layout`         | Main layout, header, and sidebar                                          |
| `src/components/layout/sidebar` | Sidebar navigation, status filters, profile, branding, and theme controls |
| `src/components/tasks`          | Task creation, statistics, and task details/edit modal                    |
| `src/context`                   | React Context definitions and providers                                   |
| `src/data`                      | Initial sample task data                                                  |
| `src/hooks`                     | Task state, persistence, and Context access                               |
| `src/pages`                     | Route-level page components                                               |
| `src/routes`                    | React Router configuration                                                |
| `src/styles`                    | Global styles and shared design tokens                                    |
| `src/utils`                     | Task creation and local storage helpers                                   |

## Application Routes

| Path         | Page           | Description                                              |
| ------------ | -------------- | -------------------------------------------------------- |
| `/`          | All Tasks      | Default task workspace                                   |
| `/tasks`     | All Tasks      | Main task workspace                                      |
| `/my-tasks`  | My Tasks       | List of all active tasks with search and sorting         |
| `/important` | Important      | Active tasks marked as important                         |
| `/trash`     | Trash          | Deleted tasks, with restore and permanent-delete actions |
| `/shared`    | Shared with Me | Coming Soon placeholder; sharing is not implemented      |
| `*`          | Not Found      | Custom 404 page for unknown routes                       |

## Task Data Model

Each task is represented by an object with the following fields:

| Field         | Description                                           |
| ------------- | ----------------------------------------------------- |
| `id`          | Unique task identifier                                |
| `title`       | Task title                                            |
| `description` | Optional task description                             |
| `status`      | Task status: `pending`, `in-progress`, or `completed` |
| `priority`    | Task priority: `low`, `medium`, or `high`             |
| `dueDate`     | Optional due date                                     |
| `isImportant` | Indicates whether the task is marked as important     |
| `isDeleted`   | Indicates whether the task is in Trash                |
| `createdAt`   | Task creation timestamp                               |
| `updatedAt`   | Timestamp of the latest task update                   |

Initial sample tasks are defined in `src/data/tasks.json`.

## Architecture and Technical Decisions

### Component-based architecture

The application is organized into route-level pages and reusable UI
components. Shared layout components provide consistent navigation,
while task-related components are reused across pages where appropriate.

### State management

`TasksProvider` exposes task data and task operations through
`TasksContext`. The `useTasks` hook manages the task state and
persistence operations, while `useTasksContext` provides access to the
shared task context.

`ThemeProvider` exposes the current theme and theme actions through
`ThemeContext`. Components access it through the `useTheme` hook.

### Local data persistence

Task data is stored in the browser's `localStorage` under the `tasks` key.

On the first application run, initial tasks are loaded from
`src/data/tasks.json` and saved to local storage.

The storage utility also supports one-time migration of previously
stored task data. During migration, initial tasks are merged with
existing tasks using their IDs. Existing user data takes priority
when IDs match.

After initialization, local storage becomes the source of truth.
Task data is validated and normalized before being used.

An empty task array is preserved, so permanently deleted tasks
are not automatically restored on subsequent reloads.

Corrupted stored data is backed up when possible before recovery.

The selected theme is stored separately under the `theme` key.

Data is local to the current browser profile. There is no backend,
remote database, cross-device synchronization, or multi-user account
system.

### Soft deletion

Moving a task to Trash sets its `isDeleted` field to `true`. The task
remains in local storage and can be restored. Permanent deletion removes
a task that is already in Trash from the stored task collection.

### Routing

`AppRoutes` uses React Router. The main application pages are rendered
inside the shared `MainLayout`. Unknown paths render the standalone Not
Found page.

### Styling and themes

CSS Modules scope component styles. Shared CSS custom properties in
`src/styles/variables.css` define design tokens such as colors, spacing,
typography, shadows, and radii. `ThemeProvider` applies the selected
theme through the root HTML element's `data-theme` attribute.

## Screenshots

Screenshots have not been added yet. This section will be updated when
screenshots of the running application are available.

Planned screenshots:

- All Tasks — Kanban view
- All Tasks — List view
- Add Task and Task Details/Edit modal
- My Tasks
- Important
- Trash
- Light and Dark themes
- Responsive mobile layout

## Current Scope and Limitations

- The application does not currently include a backend, API integration,
  authentication, user accounts, or multi-user synchronization.
- Tasks and theme preferences are stored in the current browser's
  `localStorage`.
- **My Tasks** displays all active tasks because the task model does not
  include ownership or assignment fields.
- **Shared with Me** is a visual placeholder. Sharing and collaboration
  workflows are not implemented.
- Profile, notification, and settings controls are presentation elements
  and are not connected to account or notification services.
- Automated test suites are not currently included in the project.

## Future Improvements

- Add task ownership and assignment.
- Implement task sharing, invitations, and collaboration permissions.
- Add backend persistence and user authentication.
- Add automated tests for task operations, routing, persistence, and
  theme behavior.
- Add real application screenshots and deployment instructions.

## License

No license has been specified for this project yet.
