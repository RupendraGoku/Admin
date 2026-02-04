import { ADMIN_CONFIG } from "../../../config/admin.config";

export default function RolesSettings() {
  return (
    <div>
      <h1 className="text-lg font-semibold mb-4">
        Role Labels
      </h1>

      {Object.entries(ADMIN_CONFIG.roles).map(
        ([role, label]) => (
          <div key={role} className="mb-2">
            <strong>{role}</strong> → {label}
          </div>
        )
      )}
    </div>
  );
}
