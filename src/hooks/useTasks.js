import { useState, useEffect } from "react";
import { getTasks, saveTasks } from "../utils/storage";
import { createTask } from "../utils/task";

export const useTasks = () => {
  const [tasks, setTasks] = useState(getTasks);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, createTask(newTask)]);
  };
  const updateTask = (id, updatedData) => {
    setTasks((prevTasks) => {
      return prevTasks.map((task) =>
        task.id === id
          ? { ...task, ...updatedData, updatedAt: new Date().toISOString() }
          : task,
      );
    });
  };
  const deleteTask = (id) => {
    setTasks((prevTasks) => {
      return prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              isDeleted: true,
              updatedAt: new Date().toISOString(),
            }
          : task,
      );
    });
  };
  const restoreTask = (id) => {
    setTasks((prevTasks) => {
      return prevTasks.map((task) =>
        task.id === id
          ? { ...task, isDeleted: false, updatedAt: new Date().toISOString() }
          : task,
      );
    });
  };
  const permanentDeleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id || !task.isDeleted),
    );
  };
  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    restoreTask,
    permanentDeleteTask,
  };
};
