import { BrowserRouter, Routes, Route } from "react-router-dom";
import ManagerStudent from "./pages/ManagerStudent/ManagerStudent";
import ManagerTeacher from "./pages/ManagerTeacher/ManagerTeacher";
import Dashboard from "./pages/DashboardStudent/DashboardManager";
import StudentDetail from "./pages/ManagerStudent/StudentDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/students" element={<ManagerStudent />} />
        <Route path="/students/:id" element={<StudentDetail />}/>
        <Route path="/teachers" element={<ManagerTeacher />} />
      </Routes>
    </BrowserRouter>
  );
}
