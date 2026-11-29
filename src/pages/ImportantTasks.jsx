import { useState } from "react";
import { Star, StarOff, Pencil, Trash2, CalendarDays } from "lucide-react";

import { useTasksContext } from "../hooks/useTasksContext";
import TaskDetailsModal from "../components/tasks/TaskDetailsModal";

import trashStyles from "./Trash.module.css";
import styles from "./Important.module.css";

const statusLabels = {
  pending: "To Do",
  "in-progress": "In Progress",
  completed: "Completed",
};

const formatDate = (date) => {
  if (!date) return "No due date";

  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function ImportantTasks() {
  const { tasks, updateTask, deleteTask } = useTasksContext();

  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const importantTasks = tasks.filter(
    (task) => task.isImportant && !task.isDeleted,
  );

  const selectedTask =
    importantTasks.find((task) => String(task.id) === String(selectedTaskId)) ||
    null;

  const handleRemoveImportant = (id) => {
    updateTask(id, {
      isImportant: false,
    });
  };

  const handleMoveToTrash = (task) => {
    const confirmed = window.confirm(`Move "${task.title}" to Trash?`);

    if (!confirmed) return;

    deleteTask(task.id);
  };

  return (
    <section className={trashStyles.trashPage}>
      <header className={trashStyles.pageHeader}>
        <div className={trashStyles.headerInfo}>
          <div className={trashStyles.headerIcon}>
            <Star size={26} />
          </div>

          <div>
            <h1>Important Tasks</h1>
            <p>Keep track of your most important tasks.</p>
          </div>
        </div>

        <div className={trashStyles.trashCount}>
          <strong>{importantTasks.length}</strong>
          <span>Important Tasks</span>
        </div>
      </header>

      {importantTasks.length === 0 ? (
        <div className={trashStyles.emptyState}>
          <div className={trashStyles.emptyIcon}>
            <Star size={32} strokeWidth={1.5} />
          </div>

          <h2>No important tasks</h2>

          <p>Tasks you mark as important will appear here.</p>
        </div>
      ) : (
        <div className={trashStyles.trashList}>
          {importantTasks.map((task) => (
            <article key={task.id} className={trashStyles.trashCard}>
              <div className={trashStyles.cardIcon}>
                <Star
                  size={20}
                  fill="currentColor"
                  className={styles.cardStar}
                />
              </div>

              <div className={trashStyles.taskInfo}>
                <div className={trashStyles.taskTitle}>
                  <h3>{task.title}</h3>
                </div>

                <p className={trashStyles.description}>
                  {task.description || "No description provided."}
                </p>

                <div className={trashStyles.taskMeta}>
                  <span
                    className={`${trashStyles.priorityBadge} ${trashStyles[task.priority]}`}
                  >
                    {task.priority}
                  </span>

                  <span
                    className={`${trashStyles.statusBadge} ${trashStyles[task.status]}`}
                  >
                    {statusLabels[task.status] || "Unknown"}
                  </span>

                  <span className={trashStyles.dueDate}>
                    <CalendarDays size={14} />
                    {formatDate(task.dueDate)}
                  </span>
                </div>
              </div>

              <div className={trashStyles.cardActions}>
                <button
                  type="button"
                  className={styles.editButton}
                  onClick={() => setSelectedTaskId(task.id)}
                  aria-label={`Edit task: ${task.title}`}
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  type="button"
                  className={styles.removeButton}
                  onClick={() => handleRemoveImportant(task.id)}
                  aria-label={`Remove from important: ${task.title}`}
                >
                  <StarOff size={16} />
                  Remove Star
                </button>

                <button
                  type="button"
                  className={trashStyles.deleteButton}
                  onClick={() => handleMoveToTrash(task)}
                  aria-label={`Move task to trash: ${task.title}`}
                >
                  <Trash2 size={16} />
                  Move to Trash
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
