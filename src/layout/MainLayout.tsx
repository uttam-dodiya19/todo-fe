import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "@/layout/Sidebar";

export default function MainLayout() {
  return (
    <Box className="flex min-h-screen bg-[#0f172a] text-slate-200">
      <Sidebar />
      <main className="flex-1 ml-72 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>
    </Box>
  );
}
