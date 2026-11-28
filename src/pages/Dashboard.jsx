import { useState } from "react";
import { useTasksContext } from "../hooks/useTasksContext";
import DashboardStats from "../components/dashboard/DashboardStats";
import RecentTasks from "../components/dashboard/RecentTasks";
import AddTaskModal from "../components/tasks/AddTaskModal";

export default function Dashboard() {
  const { tasks, updateTask, addTask,deleteTask } = useTasksContext();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const handleCreateTask = (newTask) => {
    addTask(newTask);
    setIsAddModalOpen(false);
  };

  return (
    <main>
      <DashboardStats />

      <RecentTasks
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
        onAddTask={() => setIsAddModalOpen(true)}
      />

      {isAddModalOpen && (
        <AddTaskModal
          onClose={() => setIsAddModalOpen(false)}
          onCreate={handleCreateTask}
        />
      )}
    </main>
  );
}
