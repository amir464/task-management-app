import AppRoutes from "./routes/AppRoutes.jsx";
import TasksProvider from "./context/TasksProvider";
import ThemeProvider from "./context/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <TasksProvider>
        <AppRoutes />
      </TasksProvider>
    </ThemeProvider>
  );
}

export default App;
