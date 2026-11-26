export const createTask = ({
  title,
  description = "",
  priority = "medium",
  dueDate = "",
  isImportant = false,
}) => {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title,
    description,
    status: "pending",
    priority,
    dueDate,
    isImportant,
    isDeleted: false,
    createdAt: now,
    updatedAt: now,
  };
};
