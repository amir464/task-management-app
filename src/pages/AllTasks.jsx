import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  CalendarDays,
  Star,
  ClipboardList,
  X,
} from "lucide-react";

import { useTasksContext } from "../hooks/useTasksContext";
import styles from "./AllTasks.module.css";

const statusLabels = {
  pending: "To Do",
  "in-progress": "In Progress",
  completed: "Completed",
};

const priorityOrder = {
  high: 3,
  medium: 2,
  low: 1,
};

const formatDate = (date) => {
  if (!date) return "No due date";

  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getDateValue = (date) => {
  if (!date) return null;

  const parsedDate = new Date(`${date.slice(0, 10)}T12:00:00`);

  return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
};

export default function AllTasks() {
  const { tasks = [] } = useTasksContext();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [importantFilter, setImportantFilter] = useState("all");
  const [dueDateFilter, setDueDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const activeTasks = tasks.filter((task) => !task.isDeleted);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);
  nextWeek.setHours(23, 59, 59, 999);
  const filteredTasks = activeTasks
    .filter((task) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        task.title?.toLowerCase().includes(searchValue) ||
        task.description?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "all" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "all" || task.priority === priorityFilter;

      const matchesImportant =
        importantFilter === "all" ||
        (importantFilter === "important" && task.isImportant) ||
        (importantFilter === "normal" && !task.isImportant);

      const taskDate = getDateValue(task.dueDate);

      let matchesDueDate = true;

      if (dueDateFilter === "no-date") {
        matchesDueDate = !taskDate;
      }

      if (dueDateFilter === "overdue") {
        matchesDueDate = taskDate && taskDate < today;
      }

      if (dueDateFilter === "today") {
        matchesDueDate = taskDate && taskDate >= today && taskDate < tomorrow;
      }

      if (dueDateFilter === "upcoming") {
        matchesDueDate =
          taskDate && taskDate >= tomorrow && taskDate <= nextWeek;
      }

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesImportant &&
        matchesDueDate
      );
    })
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }

      if (sortBy === "oldest") {
        return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
      }

      if (sortBy === "due-date") {
        const dateA = getDateValue(a.dueDate)?.getTime() ?? Infinity;
        const dateB = getDateValue(b.dueDate)?.getTime() ?? Infinity;

        return dateA - dateB;
      }

      if (sortBy === "priority") {
        return (
          (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0)
        );
      }

      return 0;
    });

  const hasActiveFilters =
    search !== "" ||
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    importantFilter !== "all" ||
    dueDateFilter !== "all" ||
    sortBy !== "newest";

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setImportantFilter("all");
    setDueDateFilter("all");
    setSortBy("newest");
  };

  return (
    <section className={styles.allTasksPage}>
      <header className={styles.pageHeader}>
        <div>
          <h1>All Tasks</h1>
          <p>Manage and organize all your tasks.</p>
        </div>

        <div className={styles.taskSummary}>
          <strong>{activeTasks.length}</strong>
          <span>Total Tasks</span>
        </div>
      </header>

      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={19} />

          <input
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search tasks"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className={styles.sortBox}>
          <ArrowUpDown size={17} />

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            aria-label="Sort tasks"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="due-date">Due Date</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>

      <div className={styles.filterSection}>
        <div className={styles.filterHeading}>
          <div>
            <SlidersHorizontal size={18} />
            <h2>Filters</h2>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={clearFilters}
            >
              Clear all
              <X size={15} />
            </button>
          )}
        </div>

        <div className={styles.filterGrid}>
          <div className={styles.filterGroup}>
            <label htmlFor="status-filter">Status</label>

            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">All Status</option>
              <option value="pending">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="priority-filter">Priority</label>

            <select
              id="priority-filter"
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="important-filter">Importance</label>

            <select
              id="important-filter"
              value={importantFilter}
              onChange={(event) => setImportantFilter(event.target.value)}
            >
              <option value="all">All Tasks</option>
              <option value="important">Important Only</option>
              <option value="normal">Not Important</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="due-date-filter">Due Date</label>

            <select
              id="due-date-filter"
              value={dueDateFilter}
              onChange={(event) => setDueDateFilter(event.target.value)}
            >
              <option value="all">All Dates</option>
              <option value="overdue">Overdue</option>
              <option value="today">Due Today</option>
              <option value="upcoming">Next 7 Days</option>
              <option value="no-date">No Due Date</option>
            </select>
          </div>
        </div>
      </div>

      <div className={styles.resultsHeader}>
        <div>
          <h2>Tasks</h2>
          <span>{filteredTasks.length} results</span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={clearFilters}
          >
            Reset Filters
          </button>
        )}
      </div>

      {filteredTasks.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <ClipboardList size={32} />
          </div>

          <h3>
            {activeTasks.length === 0 ? "No tasks yet" : "No matching tasks"}
          </h3>

          <p>
            {activeTasks.length === 0
              ? "Your tasks will appear here."
              : "Try changing your search or filters."}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              className={styles.resetButton}
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className={styles.taskList}>
          {filteredTasks.map((task) => (
            <article key={task.id} className={styles.taskCard}>
              <div
                className={`${styles.priorityLine} ${styles[task.priority]}`}
              />

              <div className={styles.taskContent}>
                <div className={styles.taskMain}>
                  <h3>{task.title}</h3>

                  {task.isImportant && (
                    <Star
                      size={17}
                      className={styles.star}
                      fill="currentColor"
                    />
                  )}
                </div>

                {task.description && (
                  <p className={styles.description}>{task.description}</p>
                )}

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
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
