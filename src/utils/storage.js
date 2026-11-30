import initialTasks from "../data/tasks.json";

const TASKS_KEY = "tasks";
const MIGRATION_KEY = "tasks_initialized_version";
const MIGRATION_VERSION = "1";

const VALID_STATUSES = ["pending", "in-progress", "completed"];
const VALID_PRIORITIES = ["low", "medium", "high"];

const isValidDateTime = (value) => {
  return (
    typeof value === "string" &&
    value.trim() !== "" &&
    !Number.isNaN(Date.parse(value))
  );
};

const isValidDateOnly = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
};

// Validate and normalize a task.
const normalizeTask = (task) => {
  if (!task || typeof task !== "object" || Array.isArray(task)) {
    return null;
  }

  const id =
    typeof task.id === "string" || typeof task.id === "number"
      ? String(task.id).trim()
      : "";

  const title = typeof task.title === "string" ? task.title.trim() : "";

  if (!id || !title) return null;

  const now = new Date().toISOString();

  const createdAt = isValidDateTime(task.createdAt) ? task.createdAt : now;

  return {
    ...task,
    id,
    title,

    description: typeof task.description === "string" ? task.description : "",

    status: VALID_STATUSES.includes(task.status) ? task.status : "pending",

    priority: VALID_PRIORITIES.includes(task.priority)
      ? task.priority
      : "medium",

    dueDate: isValidDateOnly(task.dueDate) ? task.dueDate : "",

    isImportant:
      typeof task.isImportant === "boolean" ? task.isImportant : false,

    isDeleted: typeof task.isDeleted === "boolean" ? task.isDeleted : false,

    createdAt,

    updatedAt: isValidDateTime(task.updatedAt) ? task.updatedAt : createdAt,
  };
};

// Remove invalid records and duplicate IDs.
const normalizeTasks = (tasks) => {
  const taskMap = new Map();

  tasks.forEach((task) => {
    const normalizedTask = normalizeTask(task);

    if (normalizedTask) {
      taskMap.set(normalizedTask.id, normalizedTask);
    }
  });

  return [...taskMap.values()];
};

// Get a clean copy of initial JSON data.
const getInitialTasks = () => {
  return normalizeTasks(initialTasks);
};

// Merge initial tasks with previously saved tasks.
// Existing tasks override initial tasks with the same ID.
const mergeInitialTasks = (storedTasks) => {
  const mergedTasks = new Map();

  getInitialTasks().forEach((task) => {
    mergedTasks.set(task.id, task);
  });

  storedTasks.forEach((task) => {
    mergedTasks.set(task.id, task);
  });

  return [...mergedTasks.values()];
};

// Save tasks and mark initialization as completed.
const persistTasks = (tasks) => {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));

    localStorage.setItem(MIGRATION_KEY, MIGRATION_VERSION);

    return true;
  } catch (error) {
    console.warn("Unable to persist tasks:", error);
    return false;
  }
};

// Preserve corrupted data before recovery.
const backupCorruptedData = (rawData) => {
  try {
    const backupKey = `tasks_backup_${Date.now()}`;

    localStorage.setItem(backupKey, rawData);
  } catch (error) {
    console.warn("Unable to backup corrupted task data:", error);
  }
};

// Initialize or migrate task storage.
export const getTasks = () => {
  const initialData = getInitialTasks();

  try {
    const storedData = localStorage.getItem(TASKS_KEY);

    const migrationCompleted =
      localStorage.getItem(MIGRATION_KEY) === MIGRATION_VERSION;

    // First application run.
    if (storedData === null) {
      persistTasks(initialData);
      return initialData;
    }

    let parsedData;

    try {
      parsedData = JSON.parse(storedData);
    } catch {
      backupCorruptedData(storedData);
      persistTasks(initialData);

      return initialData;
    }

    // Recover from an invalid storage structure.
    if (!Array.isArray(parsedData)) {
      backupCorruptedData(storedData);
      persistTasks(initialData);

      return initialData;
    }

    const normalizedStoredTasks = normalizeTasks(parsedData);

    // One-time migration from the previous storage system.
    const finalTasks = migrationCompleted
      ? normalizedStoredTasks
      : mergeInitialTasks(normalizedStoredTasks);

    const invalidCount = parsedData.length - normalizedStoredTasks.length;

    if (invalidCount > 0) {
      console.warn(`${invalidCount} invalid task records were ignored.`);
    }

    // Persist migrated and normalized data.
    persistTasks(finalTasks);

    return finalTasks;
  } catch (error) {
    console.warn(
      "Unable to initialize task storage. Using initial data.",
      error,
    );

    return initialData;
  }
};

// Persist task changes.
export const saveTasks = (tasks) => {
  if (!Array.isArray(tasks)) {
    console.warn("Cannot save tasks: expected an array.");
    return false;
  }

  const normalizedTasks = normalizeTasks(tasks);

  return persistTasks(normalizedTasks);
};
