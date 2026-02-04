import { useAuth } from "../../providers/AuthProvider";
import { useTenant } from "../../providers/TenantProvider";
import { ADMIN_CONFIG } from "../../config/admin.config";
import { LogOut, User } from "lucide-react";

export default function Topbar() {
  const { user, logout } = useAuth();
  const { tenant } = useTenant();

  return (
    <header className="h-14 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 flex items-center justify-between px-4">
      <div className="text-sm text-gray-600 dark:text-gray-400">
        {tenant.name}
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
          <User className="w-4 h-4" />
          <span>{user?.name}</span>
          <span className="text-gray-500 dark:text-gray-400">•</span>
          <span className="text-blue-600 dark:text-blue-400">
            {ADMIN_CONFIG.roles[user?.role] || user?.role}
          </span>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
          title="Logout"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
