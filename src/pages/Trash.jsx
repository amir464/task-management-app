import { useState } from "react";
import {
  Trash2,
  RotateCcw,
  CalendarDays,
  Star,
  AlertTriangle,
  X,
} from "lucide-react";

import { useTasksContext } from "../hooks/useTasksContext";
import styles from "./Trash.module.css";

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

export default function Trash() {
  const { tasks, restoreTask, permanentDeleteTask } = useTasksContext();

  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const deletedTasks = tasks.filter((task) => task.isDeleted);

  const selectedTask = deletedTasks.find((task) => task.id === selectedTaskId);

  const handleRestore = (id) => {
    restoreTask(id);
  };

  const handlePermanentDelete = () => {
    if (!selectedTask) return;

    permanentDeleteTask(selectedTask.id);
    setSelectedTaskId(null);
  };

  return (
    <section className={styles.trashPage}>
      <header className={styles.pageHeader}>
        <div className={styles.headerInfo}>
          <div className={styles.headerIcon}>
            <Trash2 size={26} />
          </div>

          <div>
            <h1>Trash</h1>
            <p>Restore or permanently delete your tasks.</p>
          </div>
        </div>

        <div className={styles.trashCount}>
          <strong>{deletedTasks.length}</strong>
          <span>Deleted Tasks</span>
        </div>
      </header>

      {deletedTasks.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <Trash2 size={32} strokeWidth={1.5} />
          </div>

          <h2>Trash is empty</h2>

          <p>Tasks you delete will appear here.</p>
        </div>
      ) : (
        <div className={styles.trashList}>
          {deletedTasks.map((task) => (
            <article key={task.id} className={styles.trashCard}>
              <div className={styles.cardIcon}>
                <Trash2 size={20} />
              </div>

              <div className={styles.taskInfo}>
                <div className={styles.taskTitle}>
                  <h3>{task.title}</h3>

                  {task.isImportant && (
                    <Star
                      size={16}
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
                    className={`${styles.priorityBadge} ${styles[task.priority]}`}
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
                  className={styles.restoreButton}
                  onClick={() => handleRestore(task.id)}
                  aria-label={`Restore task: ${task.title}`}
                >
                  <RotateCcw size={16} />
                  Restore
                </button>

                <button
                  type="button"
                  className={styles.deleteButton}
                  onClick={() => setSelectedTaskId(task.id)}
                  aria-label={`Permanently delete task: ${task.title}`}
                >
                  <Trash2 size={16} />
                  Delete Forever
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedTask && (
        <div
          className={styles.overlay}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedTaskId(null);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setSelectedTaskId(null);
            }
          }}
        >
          <section
            className={styles.confirmModal}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            aria-describedby="delete-description"
          >
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setSelectedTaskId(null)}
              aria-label="Close confirmation"
            >
              <X size={20} />
            </button>

            <div className={styles.warningIcon}>
              <AlertTriangle size={30} />
            </div>

            <h2 id="delete-title">Permanently Delete Task?</h2>

            <p id="delete-description">
              Are you sure you want to permanently delete
              <strong> {selectedTask.title}</strong>? This action cannot be
              undone.
            </p>

            <div className={styles.confirmActions}>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={() => setSelectedTaskId(null)}
                autoFocus
              >
                Cancel
              </button>

              <button
                type="button"
                className={styles.confirmDeleteButton}
                onClick={handlePermanentDelete}
              >
                <Trash2 size={16} />
                Delete Forever
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
