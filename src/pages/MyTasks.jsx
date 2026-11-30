import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  ClipboardList,
  CalendarDays,
  Star,
  Pencil,
  Trash2,
  ListTodo,
} from "lucide-react";

import { useTasksContext } from "../hooks/useTasksContext";
import TaskDetailsModal from "../components/tasks/TaskDetailsModal";

import styles from "./MyTasks.module.css";

const statusLabels = {
  pending: "To Do",
  "in-progress": "In Progress",
  completed: "Completed",
};

const priorityOrder = {
  high: 1,
  medium: 2,
  low: 3,
};

const formatDate = (date) => {
  if (!date) return "No due date";

  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function MyTasks() {
  const { tasks, updateTask, deleteTask } = useTasksContext();

  const { searchQuery = "" } = useOutletContext() || {};

  const [sortBy, setSortBy] = useState("dueDate");
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  // Only active tasks belong to this page.
  const activeTasks = tasks.filter((task) => !task.isDeleted);

  // Apply global header search.
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTasks = activeTasks.filter((task) => {
    return (
      task.title.toLowerCase().includes(normalizedQuery) ||
      (task.description || "").toLowerCase().includes(normalizedQuery)
    );
  });

  // Sort tasks.
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case "priority":
        return (
          (priorityOrder[a.priority] || 4) - (priorityOrder[b.priority] || 4)
        );

      case "title":
        return a.title.localeCompare(b.title);

      case "recent":
        return (
          new Date(b.updatedAt || b.createdAt).getTime() -
          new Date(a.updatedAt || a.createdAt).getTime()
        );

      case "dueDate":
      default:
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;

        return a.dueDate.localeCompare(b.dueDate);
    }
  });

  const selectedTask =
    activeTasks.find((task) => String(task.id) === String(selectedTaskId)) ||
    null;

  const handleOpenTask = (task) => {
    setSelectedTaskId(task.id);
  };

  const handleMoveToTrash = (task) => {
    const confirmed = window.confirm(`Move "${task.title}" to Trash?`);

    if (!confirmed) return;

    deleteTask(task.id);
  };

  return (
    <section className={styles.myTasksPage}>
      <header className={styles.pageHeader}>
        <div className={styles.headerInfo}>
          <div className={styles.headerIcon}>
            <ClipboardList size={26} />
          </div>

          <div>
            <h1>My Tasks</h1>
            <p>Manage and organize your personal tasks.</p>
          </div>
        </div>

        <div className={styles.taskCount}>
          <strong>{activeTasks.length}</strong>
          <span>Active Tasks</span>
        </div>
      </header>

      <div className={styles.resultsHeader}>
        <div>
          <h2>My Task List</h2>

          <span>
            {sortedTasks.length} {sortedTasks.length === 1 ? "task" : "tasks"}
            {normalizedQuery && " found"}
          </span>
        </div>

        <div className={styles.sortBox}>
          <label htmlFor="my-tasks-sort">Sort by</label>

          <select
            id="my-tasks-sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
            <option value="recent">Recently Updated</option>
            <option value="title">Title</option>
          </select>
        </div>
      </div>

      {sortedTasks.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <ListTodo size={34} strokeWidth={1.5} />
          </div>

          <h2>
            {normalizedQuery ? "No matching tasks" : "No tasks available"}
          </h2>

          <p>
            {normalizedQuery
              ? "Try changing your search keywords."
              : "Your active tasks will appear here."}
          </p>
        </div>
      ) : (
        <div className={styles.taskList}>
          {sortedTasks.map((task) => (
            <article key={task.id} className={styles.taskCard}>
              <span
                className={`${styles.priorityLine} ${styles[task.priority]}`}
              />

              <div className={styles.taskContent}>
                <div className={styles.taskMain}>
                  <button
                    type="button"
                    className={styles.taskTitleButton}
                    onClick={() => handleOpenTask(task)}
                    aria-label={`Open task: ${task.title}`}
                  >
                    <h3>{task.title}</h3>
                  </button>

                  {task.isImportant && (
                    <Star
                      size={17}
                      className={styles.star}
                      fill="currentColor"
                    />
                  )}
                </div>

                <p className={styles.description}>
                  {task.description || "No description provided."}
                </p>

                <div className={styles.taskMeta}>
                  <span
                    className={`${styles.priorityBadge} ${
                      styles[task.priority]
                    }`}
                  >
                    {task.priority}
                  </span>

                  <span
                    className={`${styles.statusBadge} ${styles[task.status]}`}
                  >
                    {statusLabels[task.status] || "Unknown"}
                  </span>

                  <span className={styles.dueDate}>
                    <CalendarDays size={14} />
                    {formatDate(task.dueDate)}
                  </span>
                </div>
              </div>

              <div className={styles.cardActions}>
                <button
                  type="button"
                  className={styles.editButton}
                  onClick={() => handleOpenTask(task)}
                  aria-label={`Edit task: ${task.title}`}
                >
                  <Pencil size={16} />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  className={styles.deleteButton}
                  onClick={() => handleMoveToTrash(task)}
                  aria-label={`Move task to trash: ${task.title}`}
                >
                  <Trash2 size={16} />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedTask && (
        <TaskDetailsModal
          key={selectedTask.id}
          task={selectedTask}
          updateTask={updateTask}
          onDelete={deleteTask}
          onClose={() => setSelectedTaskId(null)}
        />
      )}
    </section>
  );
}
