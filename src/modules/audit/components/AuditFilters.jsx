export default function AuditFilters({
  filters,
  setFilters,
}) {
  return (
    <div className="flex flex-wrap gap-3 mb-4">
      {/* Action */}
      <select
        value={filters.action || ""}
        onChange={(e) =>
          setFilters((f) => ({
            ...f,
            action: e.target.value || undefined,
          }))
        }
        className="border px-3 py-1 rounded"
      >
        <option value="">All Actions</option>
        <option value="user.create">User Created</option>
        <option value="user.update">User Updated</option>
        <option value="user.disable">User Disabled</option>
        <option value="login">Login</option>
        <option value="export">Export</option>
      </select>

      {/* Actor */}
      <input
        type="text"
        placeholder="Actor (email or name)"
        value={filters.actor || ""}
        onChange={(e) =>
          setFilters((f) => ({
            ...f,
            actor: e.target.value || undefined,
          }))
        }
        className="border px-3 py-1 rounded"
      />

      {/* From Date */}
      <input
        type="date"
        value={filters.fromDate || ""}
        onChange={(e) =>
          setFilters((f) => ({
            ...f,
            fromDate: e.target.value || undefined,
          }))
        }
        className="border px-3 py-1 rounded"
      />

      {/* To Date */}
      <input
        type="date"
        value={filters.toDate || ""}
        onChange={(e) =>
          setFilters((f) => ({
            ...f,
            toDate: e.target.value || undefined,
          }))
        }
        className="border px-3 py-1 rounded"
      />

      {/* Clear */}
      <button
        onClick={() => setFilters({})}
        className="text-sm underline text-gray-500"
      >
        Clear
      </button>
    </div>
  );
}
