import AppRoutes from "./routes/AppRoutes.jsx";
import TasksProvider from "./context/TasksProvider";
function App() {
  return (
    <TasksProvider>
      <AppRoutes />
    </TasksProvider>
  );
}

export default App;
