import { NavLink } from "react-router-dom";
import { useMemo, useEffect, useState } from "react";
import { getModules } from "../../config/modules.config";
import { TENANT_CONFIG } from "../../config/tenant.config";
import { useCan } from "../../permissions/useCan";
import { IndustryConfigManager } from "../../services/industryConfigManager";
import {
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
} from "lucide-react";
import { useUI } from "../../providers/UIProvider";
import { useTenant } from "../../providers/TenantProvider";
import { useAuth } from "../../providers/AuthProvider";

export default function Sidebar() {
  /* =============================
     ALL HOOKS (NO CONDITIONS)
  ============================== */
  const { can } = useCan();
  const { tenant } = useTenant();
  const { loading } = useAuth();
  const [modules, setModules] = useState([]);

  const {
    sidebarCollapsed,
    setSidebarCollapsed,
    darkMode,
    setDarkMode,
  } = useUI();

  // Listen for configuration changes
  useEffect(() => {
    const updateModules = () => {
      setModules(getModules());
    };
    
    updateModules();
    IndustryConfigManager.addListener(updateModules);
    
    return () => IndustryConfigManager.removeListener(updateModules);
  }, []);

  /* =============================
     TENANT CONFIG (SAFE)
  ============================== */
  const tenantConfig =
    TENANT_CONFIG[tenant?.id] ?? {};

  const enabledModuleIds =
    tenantConfig.enabledModules ?? [];

  const moduleOrder =
    tenantConfig.moduleOrder ?? [];

  /* =============================
     FILTER + SORT (MEMOIZED)
  ============================== */
  const orderedModules = useMemo(() => {
    return modules
      .filter((mod) => mod.enabled !== false)
      .filter((mod) =>
        enabledModuleIds.includes(mod.id)
      )
      .filter((mod) =>
        mod.permission ? can(mod.permission) : true
      );
  }, [modules, can, enabledModuleIds]);

  /* =============================
     GROUP BY SECTION (MEMOIZED)
  ============================== */
  const groupedModules = useMemo(() => {
    return orderedModules.reduce((acc, mod) => {
      const section = mod.section || "general";
      if (!acc[section]) acc[section] = [];
      acc[section].push(mod);
      return acc;
    }, {});
  }, [orderedModules]);

  /* =============================
     RENDER
  ============================== */
  return (
    <aside
      className={`border-r p-4 transition-all duration-200
      bg-white dark:bg-gray-950
      border-gray-200 dark:border-gray-800
      ${sidebarCollapsed ? "w-20" : "w-64"}`}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        {!sidebarCollapsed && (
          <span className="font-semibold text-lg text-gray-900 dark:text-gray-100">
            Admin Panel
          </span>
        )}

        <button
          onClick={() =>
            setSidebarCollapsed((c) => !c)
          }
          className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-800"
          aria-label="Toggle sidebar"
        >
          {sidebarCollapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>
      </div>

      {/* LOADING STATE (NO EARLY RETURN) */}
      {loading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-full" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
        </div>
      ) : (
        <>
          {/* NAVIGATION */}
          <nav className="space-y-4">
            {Object.entries(groupedModules).map(
              ([section, modules]) => (
                <div key={section}>
                  {!sidebarCollapsed && (
                    <div className="px-3 mb-1 text-xs uppercase tracking-wide text-gray-400">
                      {section}
                    </div>
                  )}

                  <div className="space-y-1">
                    {modules.map((mod) => {
                      const Icon = mod.icon;

                      return (
                        <NavLink
                          key={mod.id}
                          to={mod.route}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2 rounded text-sm
                            ${
                              isActive
                                ? "bg-gray-200 dark:bg-gray-800 font-medium"
                                : "hover:bg-gray-100 dark:hover:bg-gray-900"
                            }`
                          }
                        >
                          {Icon && <Icon size={18} />}
                          {!sidebarCollapsed && (
                            <span>{mod.label}</span>
                          )}
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              )
            )}
          </nav>

          {/* THEME TOGGLE */}
          <div className="mt-6 border-t border-gray-200 dark:border-gray-800 pt-4">
            <button
              onClick={() => setDarkMode((v) => !v)}
              className="flex items-center gap-3 px-3 py-2 rounded text-sm w-full
              hover:bg-gray-100 dark:hover:bg-gray-900"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <>
                  <Sun size={18} />
                  {!sidebarCollapsed && (
                    <span>Light Mode</span>
                  )}
                </>
              ) : (
                <>
                  <Moon size={18} />
                  {!sidebarCollapsed && (
                    <span>Dark Mode</span>
                  )}
                </>
              )}
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
