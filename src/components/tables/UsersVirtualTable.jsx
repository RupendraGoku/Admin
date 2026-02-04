// src/components/tables/UsersVirtualTable.jsx

import { FixedSizeList as List } from "react-window";
import { memo, useMemo } from "react";

const ROW_HEIGHT = 56;

/* =============================
   ROW (MEMOIZED + PURE)
============================= */
const Row = memo(function Row({ index, style, data }) {
  const {
    users,
    can,
    isSelected,
    toggleSelect,
    onToggleStatus,
    onRoleChange,
    tenantConfig,
    roleOptions,
    getRoleLabel,
  } = data;

  const user = users[index];
  if (!user) return null;

  return (
    <div
      style={style}
      className="flex border-b hover:bg-gray-50 dark:hover:bg-gray-900"
      role="row"
    >
      {can("user.update") && (
        <div className="w-12 flex items-center justify-center">
          <input
            type="checkbox"
            checked={isSelected(user.id)}
            onChange={() => toggleSelect(user.id)}
            aria-label={`Select ${user.name}`}
          />
        </div>
      )}

      <div className="flex-1 p-3 truncate" role="cell">
        {user.name}
      </div>

      <div className="flex-1 p-3 truncate" role="cell">
        {user.email}
      </div>

      <div className="w-48 p-3" role="cell">
        {can("user.update") ? (
          <select
            value={user.role}
            onChange={(e) =>
              onRoleChange(user.id, e.target.value)
            }
            className="border px-2 py-1 rounded w-full"
            aria-label={`Change role for ${user.name}`}
          >
            {roleOptions.map((role) => (
              <option key={role} value={role}>
                {getRoleLabel(role, tenantConfig)}
              </option>
            ))}
          </select>
        ) : (
          getRoleLabel(user.role, tenantConfig)
        )}
      </div>

      <div className="w-32 p-3" role="cell">
        {user.active ? "Active" : "Disabled"}
      </div>

      {can("user.update") && (
        <div className="w-40 p-3" role="cell">
          <button
            onClick={() => onToggleStatus(user.id)}
            className="underline text-blue-600"
            aria-label={
              user.active
                ? `Disable ${user.name}`
                : `Enable ${user.name}`
            }
          >
            {user.active ? "Disable" : "Enable"}
          </button>
        </div>
      )}
    </div>
  );
});

/* =============================
   VIRTUAL TABLE (OPTIMIZED)
============================= */
export default function UsersVirtualTable({
  users,
  height = 420,
  can,
  isSelected,
  toggleSelect,
  onToggleStatus,
  onRoleChange,
  tenantConfig,
  roleOptions,
  getRoleLabel,
}) {
  /**
   * ⚠️ CRITICAL:
   * itemData MUST be memoized or react-window
   * will re-render all rows on every render.
   */
  const itemData = useMemo(
    () => ({
      users,
      can,
      isSelected,
      toggleSelect,
      onToggleStatus,
      onRoleChange,
      tenantConfig,
      roleOptions,
      getRoleLabel,
    }),
    [
      users,
      can,
      isSelected,
      toggleSelect,
      onToggleStatus,
      onRoleChange,
      tenantConfig,
      roleOptions,
      getRoleLabel,
    ]
  );

  return (
    <List
      height={height}
      itemCount={users.length}
      itemSize={ROW_HEIGHT}
      width="100%"
      itemData={itemData}
      overscanCount={6} // smoother scrolling
      role="table"
      aria-rowcount={users.length}
    >
      {Row}
    </List>
  );
}
