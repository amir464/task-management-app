import { useState } from "react";
import styles from "./RecentTasks.module.css";

const columns = [
  {
    status: "pending",
    title: "To Do",
    color: "blue",
  },
  {
    status: "in-progress",
    title: "In Progress",
    color: "orange",
  },
  {
    status: "completed",
    title: "Completed",
    color: "green",
  },
];

const formatDate = (date) => {
  if (!date) return "No due date";

  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function RecentTasks({ tasks = [], updateTask, onAddTask }) {
  const [viewMode, setViewMode] = useState("kanban");

  const activeTasks = tasks.filter((task) => !task.isDeleted);

  return (
    <section className={styles.tasksSection}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitle}>
          <span className={styles.gridIcon}>▦</span>
          <h2>My Tasks</h2>
        </div>

        <div className={styles.headerActions}>
          <div className={styles.viewToggle}>
            <button
              className={viewMode === "kanban" ? styles.activeView : ""}
              onClick={() => setViewMode("kanban")}
            >
              ▦ <span>Kanban</span>
            </button>

            <button
              className={viewMode === "list" ? styles.activeView : ""}
              onClick={() => setViewMode("list")}
            >
              ☷ <span>List</span>
            </button>
          </div>

          <button className={styles.addTaskButton} onClick={onAddTask}>
            <span>＋</span>
            Add Task
          </button>
        </div>
      </div>

      {viewMode === "kanban" && (
        <div className={styles.kanbanBoard}>
          {columns.map((column) => {
            const columnTasks = activeTasks.filter(
              (task) => task.status === column.status,
            );

            return (
              <div
                key={column.status}
                className={`${styles.kanbanColumn} ${styles[column.color]}`}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                }}
                onDrop={(event) => {
                  event.preventDefault();

                  const taskId = event.dataTransfer.getData("text/plain");

                  if (!taskId) return;

                  const draggedTask = tasks.find((task) => task.id === taskId);

                  if (!draggedTask) return;

                  if (draggedTask.status === column.status) return;

                  updateTask(taskId, {
                    status: column.status,
                  });
                }}
              >
                <div className={styles.columnHeader}>
                  <h3>{column.title}</h3>

                  <span className={styles.taskCount}>{columnTasks.length}</span>

                  <button className={styles.moreButton}>⋮</button>
                </div>

                <div className={styles.columnBody}>
                  {columnTasks.map((task) => (
                    <article
                      key={task.id}
                      className={styles.taskCard}
                      draggable={true}
                      onDragStart={(event) => {
                        event.dataTransfer.setData("text/plain", task.id);
                        event.dataTransfer.effectAllowed = "move";
                      }}
                    >
                      <div
                        className={`${styles.priorityLine} ${styles[task.priority]}`}
                      />

                      <div className={styles.cardContent}>
                        <div className={styles.cardTitle}>
                          <h4>{task.title}</h4>

                          {task.isImportant && (
                            <span className={styles.star}>★</span>
                          )}
                        </div>

                        <div className={styles.cardMeta}>
                          <span
                            className={`${styles.priorityBadge} ${styles[task.priority]}`}
                          >
                            {task.priority}
                          </span>

                          <span className={styles.dueDate}>
                            <span>▦</span>
                            {formatDate(task.dueDate)}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}

                  {columnTasks.length === 0 && (
                    <div className={styles.emptyColumn}>No tasks yet</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {viewMode === "list" && (
        <div className={styles.listContainer}>
          <div className={styles.listHeader}>
            <span>Task</span>
            <span>Priority</span>
            <span>Status</span>
            <span>Due Date</span>
          </div>

          {activeTasks.map((task) => (
            <div key={task.id} className={styles.listRow}>
              <span className={styles.listTaskTitle}>{task.title}</span>

              <span
                className={`${styles.priorityBadge} ${styles[task.priority]}`}
              >
                {task.priority}
              </span>

              <span className={styles.listStatus}>
                {task.status === "pending"
                  ? "To Do"
                  : task.status === "in-progress"
                    ? "In Progress"
                    : "Completed"}
              </span>

              <span className={styles.dueDate}>{formatDate(task.dueDate)}</span>
            </div>
          ))}

          {activeTasks.length === 0 && (
            <div className={styles.emptyColumn}>No tasks available</div>
          )}
        </div>
      )}
    </section>
  );
}
