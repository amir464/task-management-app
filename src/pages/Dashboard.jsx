import { useTasksContext } from "../hooks/useTasksContext";
import DashboardStats from "../components/dashboard/DashboardStats";
import RecentTasks from "../components/dashboard/RecentTasks";

export default function Dashboard() {
  const { tasks, updateTask } = useTasksContext();
  return (
    <main>
      <DashboardStats />

      <RecentTasks tasks={tasks} updateTask={updateTask} />
    </main>
  );
}
