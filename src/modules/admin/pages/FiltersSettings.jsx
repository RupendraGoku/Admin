import { USER_FILTERS } from "../../../config/filters.config";

export default function FiltersSettings() {
  return (
    <div>
      <h1 className="text-lg font-semibold mb-4">
        Filters Configuration
      </h1>

      {Object.entries(USER_FILTERS).map(
        ([role, filters]) => (
          <div key={role} className="mb-4">
            <h2 className="font-medium">{role}</h2>

            <ul className="ml-4 list-disc">
              {filters.map(f => (
                <li key={f.key}>
                  {f.label} ({f.key})
                </li>
              ))}
            </ul>
          </div>
        )
      )}
    </div>
  );
}
