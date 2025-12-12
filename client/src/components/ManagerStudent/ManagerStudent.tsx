import HeaderManagerStudent from "./HeaderManagerStudent";
import { ListStudent } from "./ListStudent";
import NavbarManagerStudent from "./NavbarManagerStudent";
import SideBarManagerStudent from "../SideBarManager";

function ManagerStudent() {
  return (
    <div className="flex flex-row gap-6 min-h-screen bg-slate-50">
      <div className="w-64 shadow-slate-300">
        <SideBarManagerStudent />
      </div>
      <div className="flex-col flex-1 p-4">
        <div className="mb-12">
          <HeaderManagerStudent />
        </div>
        <div className="mb-4">
          <NavbarManagerStudent />
        </div>
        <div>
          <ListStudent />
        </div>
      </div>
    </div>
  );
}

export default ManagerStudent;
