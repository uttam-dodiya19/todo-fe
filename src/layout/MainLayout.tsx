import { Outlet } from "react-router-dom";
import Header from "@/layout/Header";

export default function MainLayout() {
  return (
    <div className="min-h-dvh">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-4 sm:px-6 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}
