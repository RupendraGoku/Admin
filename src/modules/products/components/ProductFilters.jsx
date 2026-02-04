import { PRODUCT_FILTERS } from "../../../config/filters.config";
import { useAuth } from "../../../providers/AuthProvider";

export default function ProductFilters({ filters, setFilters }) {
  const { user } = useAuth();
  const config = PRODUCT_FILTERS[user.role] || [];

  if (!config.length) return null;

  return (
    <div className="flex gap-3 mb-4">
      {config.map((f) => (
        <input
          key={f.key}
          placeholder={f.label}
          className="border px-2 py-1 text-sm rounded"
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              [f.key]: e.target.value,
            }))
          }
        />
      ))}
    </div>
  );
}
