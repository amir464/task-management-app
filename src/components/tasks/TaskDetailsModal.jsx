import { useState } from "react";
import styles from "./TaskDetailsModal.module.css";

const statusLabels = {
  pending: "To Do",
  "in-progress": "In Progress",
  completed: "Completed",
};

const getFormData = (task) => ({
  title: task.title || "",
  description: task.description || "",
  priority: task.priority || "medium",
  status: task.status || "pending",
  dueDate: task.dueDate || "",
  isImportant: Boolean(task.isImportant),
});

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatDateTime = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

export default function TaskDetailsModal({
  task,
  updateTask,
  onDelete,
  onClose,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const [formData, setFormData] = useState(() => getFormData(task));

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (name === "title") {
      setError("");
    }
  };

  const handleEdit = () => {
    setFormData(getFormData(task));
    setError("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setFormData(getFormData(task));
    setError("");
    setIsEditing(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = formData.title.trim();

    if (!title) {
      setError("Task title is required.");
      return;
    }

    updateTask(task.id, {
      ...formData,
      title,
      description: formData.description.trim(),
    });

    setError("");
    setIsEditing(false);
  };

  const handleDelete = () => {
    onDelete(task.id);
    onClose();
  };

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-detail-title"
      >
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              {isEditing
                ? "EDIT TASK"
                : isConfirmingDelete
                  ? "DELETE TASK"
                  : "TASK DETAILS"}
            </span>

            <h2>
              {isEditing
                ? "Edit Task"
                : isConfirmingDelete
                  ? "Move to Trash?"
                  : "Task Overview"}
            </h2>
          </div>

          <div className={styles.headerActions}>
            {!isEditing && !isConfirmingDelete && (
              <button
                type="button"
                className={styles.editButton}
                onClick={handleEdit}
              >
                <span>✎</span>
                Edit
              </button>
            )}

            <button
              type="button"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close details"
            >
              ×
            </button>
          </div>
        </header>

        {isEditing ? (
          <form onSubmit={handleSubmit}>
            <div className={styles.content}>
              <div className={styles.formGroup}>
                <label htmlFor="edit-title">Task Title *</label>

                <input
                  id="edit-title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={120}
                  required
                  autoFocus
                />

                {error && <span className={styles.error}>{error}</span>}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="edit-description">Description</label>

                <textarea
                  id="edit-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  maxLength={1000}
                />
              </div>

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="edit-priority">Priority</label>

                  <select
                    id="edit-priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="edit-status">Status</label>

                  <select
                    id="edit-status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="pending">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="edit-dueDate">Due Date</label>

                <input
                  id="edit-dueDate"
                  name="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={handleChange}
                />
              </div>

              <label className={styles.importantOption}>
                <input
                  type="checkbox"
                  name="isImportant"
                  checked={formData.isImportant}
                  onChange={handleChange}
                />

                <span className={styles.customCheckbox}></span>
                <span>Mark as important</span>
                <span className={styles.star}>★</span>
              </label>
            </div>

            <footer className={styles.footer}>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={handleCancel}
              >
                Cancel
              </button>

              <button type="submit" className={styles.saveButton}>
                Save Changes
              </button>
            </footer>
          </form>
        ) : isConfirmingDelete ? (
          <div className={styles.content}>
            <div className={styles.deleteConfirmation}>
              <span className={styles.deleteIcon}>!</span>

              <h3>Move this task to Trash?</h3>

              <p>
                <strong>{task.title}</strong> will be removed from your active
                tasks. You can restore it later from the Trash page.
              </p>

              <div className={styles.deleteActions}>
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={() => setIsConfirmingDelete(false)}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className={styles.confirmDeleteButton}
                  onClick={handleDelete}
                >
                  Move to Trash
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.content}>
              <div className={styles.titleSection}>
                <div className={styles.titleRow}>
                  <h3 id="task-detail-title">{task.title}</h3>

                  {task.isImportant && (
                    <span className={styles.importantLabel}>★ Important</span>
                  )}
                </div>

                <p className={styles.description}>
                  {task.description || "No description provided."}
                </p>
              </div>

              <div className={styles.detailsGrid}>
                <div className={styles.detailItem}>
                  <span className={styles.label}>Priority</span>

                  <span className={`${styles.badge} ${styles[task.priority]}`}>
                    {task.priority}
                  </span>
                </div>

                <div className={styles.detailItem}>
                  <span className={styles.label}>Status</span>

                  <span className={`${styles.badge} ${styles[task.status]}`}>
                    {statusLabels[task.status] || "Unknown"}
                  </span>
                </div>

                <div className={styles.detailItem}>
                  <span className={styles.label}>Due Date</span>
                  <strong>{formatDate(task.dueDate)}</strong>
                </div>

                <div className={styles.detailItem}>
                  <span className={styles.label}>Importance</span>

                  <strong>{task.isImportant ? "Important" : "Normal"}</strong>
                </div>
              </div>

              <div className={styles.timestamps}>
                <div>
                  <span className={styles.label}>Created At</span>
                  <span>{formatDateTime(task.createdAt)}</span>
                </div>

                <div>
                  <span className={styles.label}>Last Updated</span>
                  <span>{formatDateTime(task.updatedAt)}</span>
                </div>
              </div>
            </div>

            <footer className={styles.footer}>
              <button
                type="button"
                className={styles.deleteButton}
                onClick={() => setIsConfirmingDelete(true)}
              >
                Delete
              </button>

              <button
                type="button"
                className={styles.cancelButton}
                onClick={onClose}
              >
                Close
              </button>
            </footer>
          </>
        )}
      </section>
    </div>
  );
}
