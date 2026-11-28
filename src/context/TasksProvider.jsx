import { TasksContext } from "./TasksContext";
import { useTasks } from "../hooks/useTasks";

export default function TasksProvider({ children }) {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    restoreTask,
    permanentDeleteTask,
  } = useTasks();

  return (
    <TasksContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        restoreTask,
        permanentDeleteTask,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}
