export const createTask = ({
  title,
  description = "",
  status = "pending",
  priority = "medium",
  dueDate = "",
  isImportant = false,
}) => {
  const now = new Date().toISOString();

  const validStatuses = ["pending", "in-progress", "completed"];

  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    description,
    status: validStatuses.includes(status) ? status : "pending",
    priority,
    dueDate,
    isImportant,
    isDeleted: false,
    createdAt: now,
    updatedAt: now,
  };
};
