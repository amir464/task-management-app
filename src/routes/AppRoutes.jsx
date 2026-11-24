import { Routes, Route } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
// import Dashboard from "../pages/Dashboard";
// import AllTasks from "../pages/AllTasks";
// import MyTasks from "../pages/MyTasks";
// import SharedTasks from "../pages/SharedTasks";
// import ImportantTasks from "../pages/ImportantTasks";
// import Trash from "../pages/Trash";
// import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* <Route index element={<Dashboard />} />

        <Route path="tasks" element={<AllTasks />} />
        <Route path="my-tasks" element={<MyTasks />} />
        <Route path="shared" element={<SharedTasks />} />
        <Route path="important" element={<ImportantTasks />} />
        <Route path="trash" element={<Trash />} /> */}
      </Route>
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}

export default AppRoutes;
