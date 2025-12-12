import { BrowserRouter, Routes, Route } from "react-router-dom";
import ManagerStudent from "./components/ManagerStudent/ManagerStudent";
import ManagerTeacher from "./components/ManagerTeacher/ManagerTeacher";
import Dashboard from "./components/DashboardStudent/DashboardManager";
import StudentDetail from "./components/ManagerStudent/StudentDetail";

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
