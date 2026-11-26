import { useTasksContext } from "../hooks/useTasksContext";

export default function AllTasks() {
  const { tasks } = useTasksContext();
  const activeTasks = tasks.filter((task) => !task.isDeleted);
  return <div>All Tasks: {activeTasks.length}</div>;
}
