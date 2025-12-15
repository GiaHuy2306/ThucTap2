import { useState } from "react";

import SideBarManagerStudent from "../../components/layout/SideBarManager";
import HeaderManagerStudent from "../../components/students/StudentHeader";
import NavbarManagerStudent from "../../components/students/NavbarManagerStudent";
import { StudentTable } from "../../components/students/StudentTable";
import StudentModalForm from "../../components/students/StudentModalForm";

export default function ManagerStudent() {
  // ===== MODAL STATE =====
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"add" | "edit">("add");
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  // ===== HANDLERS =====
  const handleAdd = () => {
    setMode("add");
    setSelectedStudent(null);
    setOpen(true);
  };

  const handleEdit = (student: any) => {
    setMode("edit");
    setSelectedStudent(student);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedStudent(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* SIDEBAR */}
      <div className="w-64">
        <SideBarManagerStudent />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col p-4 gap-6">
        {/* HEADER */}
        <HeaderManagerStudent onAdd={handleAdd} />

        {/* NAVBAR */}
        <NavbarManagerStudent />

        {/* TABLE */}
        <StudentTable onEdit={handleEdit} />

        {/* MODAL */}
        <StudentModalForm
          key={mode === "edit" ? selectedStudent?.id : "add"}
          open={open}
          mode={mode}
          student={selectedStudent}
          onClose={handleClose}
        />
      </div>
    </div>
  );
}
