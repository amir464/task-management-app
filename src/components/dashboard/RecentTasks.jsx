import { useState } from "react";
import styles from "./RecentTasks.module.css";
import TaskDetailsModal from "../tasks/TaskDetailsModal";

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

const statusLabel = (status) => {
  return columns.find((column) => column.status === status)?.title || "Unknown";
};

export default function RecentTasks({
  tasks = [],
  updateTask,
  deleteTask,
  onAddTask,
  selectedStatus = "all",
  searchQuery = "",
}) {
  const [viewMode, setViewMode] = useState("kanban");
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const activeTasks = tasks.filter((task) => !task.isDeleted);
  const normalizedSearch = searchQuery.trim().toLocaleLowerCase("fa-IR");

  const filteredTasks = activeTasks.filter((task) => {
    const matchesStatus =
      selectedStatus === "all" || task.status === selectedStatus;

    const searchableText = [task.title, task.description]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase("fa-IR");

    const matchesSearch =
      !normalizedSearch || searchableText.includes(normalizedSearch);

    return matchesStatus && matchesSearch;
  });
  const selectedTask =
    activeTasks.find((task) => String(task.id) === String(selectedTaskId)) ||
    null;

  const openTask = (task) => {
    setSelectedTaskId(task.id);
  };

  const handleQuickDelete = (event, task) => {
    event.stopPropagation();

    const confirmed = window.confirm(`Move "${task.title}" to Trash?`);

    if (!confirmed) return;

    deleteTask(task.id);
  };

  const handleDragStart = (event, task) => {
    setDraggedTaskId(String(task.id));

    event.dataTransfer.setData("text/plain", String(task.id));

    event.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (event, column) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";

    if (dragOverColumn !== column.status) {
      setDragOverColumn(column.status);
    }
  };

  const handleDrop = (event, column) => {
    event.preventDefault();

    const taskId = event.dataTransfer.getData("text/plain");

    try {
      if (!taskId) return;

      const draggedTask = tasks.find((task) => String(task.id) === taskId);

      if (!draggedTask || draggedTask.isDeleted) return;

      if (draggedTask.status === column.status) return;

      updateTask(draggedTask.id, {
        status: column.status,
      });
    } finally {
      setDraggedTaskId(null);
      setDragOverColumn(null);
    }
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverColumn(null);
  };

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
              type="button"
              className={viewMode === "kanban" ? styles.activeView : ""}
              onClick={() => setViewMode("kanban")}
            >
              ▦ <span>Kanban</span>
            </button>

            <button
              type="button"
              className={viewMode === "list" ? styles.activeView : ""}
              onClick={() => setViewMode("list")}
            >
              ☷ <span>List</span>
            </button>
          </div>

          <button
            type="button"
            className={styles.addTaskButton}
            onClick={onAddTask}
          >
            <span>＋</span>
            Add Task
          </button>
        </div>
      </div>

      {viewMode === "kanban" && (
        <div className={styles.kanbanBoard}>
          {columns.map((column) => {
            const columnTasks = filteredTasks.filter(
              (task) => task.status === column.status,
            );

            return (
              <div
                key={column.status}
                className={`
                  ${styles.kanbanColumn}
                  ${styles[column.color]}
                  ${dragOverColumn === column.status ? styles.dragOver : ""}
                `}
                onDragOver={(event) => handleDragOver(event, column)}
                onDrop={(event) => handleDrop(event, column)}
                onDragLeave={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setDragOverColumn(null);
                  }
                }}
              >
                <div className={styles.columnHeader}>
                  <h3>{column.title}</h3>

                  <span className={styles.taskCount}>{columnTasks.length}</span>

                  <button
                    type="button"
                    className={styles.moreButton}
                    aria-label={`More options for ${column.title}`}
                  >
                    ⋮
                  </button>
                </div>

                <div className={styles.columnBody}>
                  {columnTasks.map((task) => (
                    <article
                      key={task.id}
                      className={`
                        ${styles.taskCard}
                        ${
                          draggedTaskId === String(task.id)
                            ? styles.dragging
                            : ""
                        }
                      `}
                      draggable
                      onDragStart={(event) => handleDragStart(event, task)}
                      onDragEnd={handleDragEnd}
                    >
                      <button
                        type="button"
                        className={styles.taskOpenButton}
                        aria-label={`Open task: ${task.title}`}
                        onClick={() => openTask(task)}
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
                      </button>

                      <button
                        type="button"
                        className={styles.deleteTaskButton}
                        title="Move to Trash"
                        aria-label={`Delete task: ${task.title}`}
                        onClick={(event) => handleQuickDelete(event, task)}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="17"
                          height="17"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 6h18" />
                          <path d="M8 6V4h8v2" />
                          <path d="m19 6-1 14H6L5 6" />
                          <path d="M10 11v5" />
                          <path d="M14 11v5" />
                        </svg>
                      </button>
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

          {filteredTasks.map((task) => (
            <div key={task.id} className={styles.listRow}>
              <button
                type="button"
                className={styles.listTaskTitle}
                onClick={() => openTask(task)}
              >
                {task.title}
              </button>

              <span
                className={`${styles.priorityBadge} ${styles[task.priority]}`}
              >
                {task.priority}
              </span>

              <span className={styles.listStatus}>
                {statusLabel(task.status)}
              </span>

              <span className={styles.dueDate}>{formatDate(task.dueDate)}</span>
            </div>
          ))}

          {filteredTasks.length === 0 && (
            <div className={styles.emptyColumn}>No tasks available</div>
          )}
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
