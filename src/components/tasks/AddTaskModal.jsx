import { useState } from "react";
import styles from "./AddTaskModal.module.css";

const initialForm = {
  title: "",
  description: "",
  priority: "medium",
  status: "pending",
  dueDate: "",
  isImportant: false,
};

export default function AddTaskModal({ onClose, onCreate }) {
  const [formData, setFormData] = useState(initialForm);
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

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = formData.title.trim();

    if (!title) {
      setError("Task title is required.");
      return;
    }

    onCreate({
      ...formData,
      title,
    });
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
        aria-labelledby="add-task-title"
      >
        <header className={styles.modalHeader}>
          <div>
            <span className={styles.eyebrow}>NEW TASK</span>
            <h2 id="add-task-title">Create New Task</h2>
            <p>Add a new task to your workspace.</p>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div className={styles.formBody}>
            <div className={styles.formGroup}>
              <label htmlFor="title">Task Title *</label>

              <input
                type="text"
                id="title"
                name="title"
                placeholder="Enter task title..."
                value={formData.title}
                onChange={handleChange}
                maxLength={120}
                required
                autoFocus
              />

              {error && <span className={styles.error}>{error}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="description">Description</label>

              <textarea
                id="description"
                name="description"
                placeholder="Write a short description..."
                value={formData.description}
                onChange={handleChange}
                rows={4}
                maxLength={1000}
              />
            </div>

            {/* Priority and Status */}

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="priority">Priority</label>

                <select
                  id="priority"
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
                <label htmlFor="status">Status</label>

                <select
                  id="status"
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
              <label htmlFor="dueDate">Due Date</label>

              <input
                type="date"
                id="dueDate"
                name="dueDate"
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

            <div className={styles.preview}>
              <span className={styles.previewLabel}>LIVE PREVIEW</span>

              <h3>{formData.title || "Your task title will appear here"}</h3>

              <p>
                {formData.description ||
                  "Your task description will appear here."}
              </p>

              <div className={styles.previewMeta}>
                <span
                  className={`${styles.priorityBadge} ${styles[formData.priority]}`}
                >
                  {formData.priority}
                </span>

                <span className={styles.statusText}>
                  {formData.status === "pending"
                    ? "To Do"
                    : formData.status === "in-progress"
                      ? "In Progress"
                      : "Completed"}
                </span>

                {formData.isImportant && (
                  <span className={styles.star}>★ Important</span>
                )}
              </div>
            </div>
          </div>

          <footer className={styles.modalFooter}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className={styles.submitButton}>
              <span>＋</span>
              Create Task
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
