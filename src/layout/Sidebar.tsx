import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CheckCircle2,
  ListTodo,
  // Settings,
  // LogOut,
} from "lucide-react";
import { ROUTES } from "@/routes/routeConfig";

const menuItems = [
  {
    icon: <LayoutDashboard size={20} />,
    label: "Dashboard",
    path: ROUTES.DASHBOARD,
  },
  { icon: <ListTodo size={20} />, label: "Tasks", path: ROUTES.TODOS },
];

export default function Sidebar() {
  return (
    <aside className="w-64 glass-card h-[calc(100vh-2rem)] m-4 flex flex-col p-4 fixed left-0 top-0">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <CheckCircle2 className="text-white" size={24} />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          TaskFlow
        </span>
      </div>

      <nav className="flex-1 flex flex-col gap-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* <div className="mt-auto flex flex-col gap-2 pt-4 border-t border-white/5">
        <button className="nav-link w-full text-left">
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </button>
        <button className="nav-link w-full text-left text-rose-400 hover:bg-rose-500/10 hover:text-rose-400">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div> */}
    </aside>
  );
}
