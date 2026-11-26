import initialTasks from "../data/tasks.json";

export const getTasks = () => {
  const tasks = localStorage.getItem("tasks");

  if (tasks !== null) {
    return JSON.parse(tasks);
  }

  saveTasks(initialTasks);
  return initialTasks;
};

export const saveTasks = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};
