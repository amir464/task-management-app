import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import { useTasksContext } from "../hooks/useTasksContext";

import AllTasksStats from "../components/tasks/AllTasksStats";
import RecentTasks from "../components/dashboard/RecentTasks";
import AddTaskModal from "../components/tasks/AddTaskModal";

export default function AllTasks() {
  const { tasks, updateTask, addTask, deleteTask } = useTasksContext();

  const { selectedStatus = "all", searchQuery = "" } = useOutletContext() || {};

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleCreateTask = (newTask) => {
    addTask(newTask);
    setIsAddModalOpen(false);
  };

  return (
    <main>
      <AllTasksStats />

      <RecentTasks
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
        selectedStatus={selectedStatus}
        searchQuery={searchQuery}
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
