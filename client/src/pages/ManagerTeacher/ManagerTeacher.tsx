import HeaderManagerTeacher from "./HeaderManagerTeacher";
import { ListTeacher } from "./ListTeacher";
import NavbarManagerStudent from "../../components/students/NavbarManagerStudent";
import SideBarManager from "../../components/layout/SideBarManager";

export default function ManagerStudent() {
  return (
    <div className="flex flex-row gap-6 min-h-screen bg-slate-50">
      <div className="w-64 shadow-slate-300">
        <SideBarManager />
      </div>
      <div className="flex-col flex-1 p-4">
        <div className="mb-4">
          <HeaderManagerTeacher />
        </div>
        <div className="mb-12">
          <NavbarManagerStudent />
        </div>
        <div>
          <ListTeacher />
        </div>
      </div>
    </div>
  );
}
