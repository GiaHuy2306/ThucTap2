import { NavLink } from "react-router-dom";

import studentIcon from "./icon/studentIcon.png";
import mankaiLogo from "./icon/Frame 10.png";
import classIcon from "./icon/class.png";
import teacherIcon from "./icon/studentIcon.png";
import courseIcon from "./icon/course.png";
import periodIcon from "./icon/period.png";
import questionIcon from "./icon/question.png";
import examIcon from "./icon/exam.png";
import statisticIcon from "./icon/statistic.png";
import dashboardIcon from "./icon/dashboard.png"

export default function SideBarManagerStudent() {
  const menu = [
    { icon: dashboardIcon, label: "Dashboard", path: "/"},
    { icon: studentIcon, label: "Students", path: "/students" },
    { icon: teacherIcon, label: "Teachers", path: "/teachers" },
    { icon: courseIcon, label: "Course", path: "/courses" },
    { icon: periodIcon, label: "Period", path: "/period" },
    { icon: classIcon, label: "Classes", path: "/classes" },
    { icon: questionIcon, label: "Questions", path: "/questions" },
    { icon: examIcon, label: "Exams", path: "/exams" },
    { icon: statisticIcon, label: "Statistic", path: "/statistic" },
  ];

  return (
    <div className="w-64 bg-white border-r h-screen shadow-lg shadow-slate-300 rounded-md">
      {/* Logo */}
      <div className="flex gap-2 mb-6 p-4">
        <img src={mankaiLogo} alt="Mankai" className="w-10" />
        <div className="text-2xl font-semibold">Mankai Admin</div>
      </div>

      {/* Menu */}
      <ul className="space-y-2">
        {menu.map((item, idx) => (
          <li key={idx}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-4 rounded-lg cursor-pointer 
                hover:bg-blue-100 
                ${isActive ? "bg-blue-200 text-blue-700 font-semibold" : "text-gray-700"}`
              }
            >
              <img src={item.icon} alt={item.label} className="w-4" />
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
