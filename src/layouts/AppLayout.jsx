import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { useApp } from "../context/AppProvider.jsx";

export default function AppLayout() {
  const { sidebarOpen } = useApp();
  
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex justify-center">
      <div className="w-full">
        <Navbar />
        <div className="flex  max-w-7xl mx-auto">
          <aside className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } fixed z-40 mt-25 inset-y-0  w-58 transition-transform md:translate-x-0`}>
            <Sidebar />
          </aside>

          <main className="flex-1 w-full md:ml-64 p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
