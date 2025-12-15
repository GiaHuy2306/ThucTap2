import { useEffect, useState } from "react";
import { addStudent, updateStudent } from "../../redux/slices/studentSlice";
import type { StudentForm } from "../../redux/types/student";
import { useAppDispatch } from "../../redux/hook";

type Props = {
  open: boolean;
  mode: "add" | "edit";
  student?: any;
  onClose: () => void;
};

const emptyForm: StudentForm = {
  studentCode: "",
  name: "",
  birthday: "",
  className: "",
  gender: "",
  address: "",
  email: "",
};

export default function StudentModalForm({
  open,
  mode,
  student,
  onClose,
}: Props) {
  const [form, setForm] = useState<StudentForm>(emptyForm);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!open) return;

    if (mode === "edit" && student) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        studentCode: student.studentCode,
        name: student.name,
        birthday: student.birthday,
        className: student.className,
        gender: student.gender,
        address: student.address,
        email: student.email,
      });
    }

    if (mode === "add") {
      setForm(emptyForm)
    }
  }, [open, mode, student]);

  if (!open) return null;

  const handleSubmit = () => {
    if (mode === "add") {
      dispatch(addStudent(form));
    } else {
      dispatch(
        updateStudent({
          id: student.id,
          data: form,
        }) as any
      );
    }

    onClose(); // đóng modal sau khi submit
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-[400px] p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">
          {mode === "add" ? "Thêm sinh viên" : "Sửa sinh viên"}
        </h2>

        <input
          value={form.studentCode}
          onChange={(e) => setForm({ ...form, studentCode: e.target.value })}
          placeholder="Mã sinh viên"
          className="w-full border p-2 mb-2"
        />

        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Tên sinh viên"
          className="w-full border p-2 mb-2"
        />

        <input
          type="date"
          value={form.birthday}
          onChange={(e) => setForm({ ...form, birthday: e.target.value })}
          className="w-full border p-2 mb-2"
        />

        <input
          value={form.className}
          onChange={(e) => setForm({ ...form, className: e.target.value })}
          placeholder="Lớp"
          className="w-full border p-2 mb-4"
        />

        <input
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          placeholder="Địa chỉ"
          className="w-full border p-2 mb-2"
        />

        <input
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
          className="w-full border p-2 mb-2"
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose}>Huỷ</button>
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {mode === "add" ? "Thêm" : "Cập nhật"}
          </button>
        </div>
      </div>
    </div>
  );
}
