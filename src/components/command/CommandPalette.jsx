import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { MODULES } from "../../config/modules.config";
import { useCan } from "../../permissions/useCan";
import { useUI } from "../../providers/UIProvider";
import { Search } from "lucide-react";

export default function CommandPalette() {
  const { commandOpen, setCommandOpen, setDarkMode } = useUI();
  const { can } = useCan();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");

  // ESC to close
  useEffect(() => {
    if (!commandOpen) return;

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setCommandOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandOpen, setCommandOpen]);

  // Reset search when closed
  useEffect(() => {
    if (!commandOpen) setQuery("");
  }, [commandOpen]);

  const commands = useMemo(() => {
    const moduleCommands = MODULES
      .filter((m) => m.enabled !== false)
      .filter((m) => (m.permission ? can(m.permission) : true))
      .map((m) => ({
        id: `nav-${m.id}`,
        label: m.label,
        action: () => {
          navigate(m.route);
          setCommandOpen(false);
        },
      }));

    const systemCommands = [
      {
        id: "toggle-theme",
        label: "Toggle Dark Mode",
        action: () => {
          setDarkMode((v) => !v);
          setCommandOpen(false);
        },
      },
    ];

    return [...moduleCommands, ...systemCommands];
  }, [can, navigate, setCommandOpen, setDarkMode]);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  if (!commandOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center pt-24"
      role="dialog"
      aria-modal="true"
      onClick={() => setCommandOpen(false)} // ✅ CLICK OUTSIDE CLOSE
    >
      <div
        className="w-full max-w-lg rounded-xl bg-white dark:bg-gray-950
        border border-gray-200 dark:border-gray-800 shadow-lg"
        onClick={(e) => e.stopPropagation()} // ✅ KEEP INSIDE CLICKS
      >
        {/* Search */}
        <div className="flex items-center gap-2 px-4 py-3 border-b dark:border-gray-800">
          <Search size={18} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command…"
            className="w-full bg-transparent outline-none text-sm"
          />
        </div>

        {/* Results */}
        <ul className="max-h-72 overflow-auto">
          {filtered.map((cmd) => (
            <li
              key={cmd.id}
              onClick={cmd.action}
              className="px-4 py-2 text-sm cursor-pointer
              hover:bg-gray-100 dark:hover:bg-gray-900"
            >
              {cmd.label}
            </li>
          ))}

          {filtered.length === 0 && (
            <li className="px-4 py-4 text-sm text-gray-500">
              No results
            </li>
          )}
        </ul>
      </div>
    </div>,
    document.body
  );
}
