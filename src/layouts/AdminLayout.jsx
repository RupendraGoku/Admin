import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import Sidebar from "./parts/Sidebar";
import Topbar from "./parts/Topbar";
import CommandPalette from "../components/command/CommandPalette";
import { useUI } from "../providers/UIProvider";

export default function AdminLayout() {
  const { commandOpen, setCommandOpen } = useUI();

  useEffect(() => {
    const handler = (e) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", handler);
    return () =>
      window.removeEventListener("keydown", handler);
  }, [setCommandOpen]);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>

      <CommandPalette />
    </div>
  );
}
