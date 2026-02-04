import { PERMISSION_MATRIX } from "../../../permissions/permissionMatrix";
import { useTenant } from "../../../providers/TenantProvider";
import { getRoleLabel } from "../../../utils/roleLabel";

export default function PermissionEditor() {
  const { tenantConfig } = useTenant();

  return (
    <div>
      <h1 className="text-lg font-semibold mb-4">
        Role Permissions
      </h1>

      <div className="space-y-6">
        {Object.entries(PERMISSION_MATRIX).map(
          ([role, permissions]) => (
            <div
              key={role}
              className="border rounded p-4"
            >
              {/* ✅ Dynamic role label */}
              <h2 className="font-medium mb-1">
                {getRoleLabel(role, tenantConfig)}
              </h2>

              {/* Optional: show system role (recommended for admins) */}
              <p className="text-xs text-gray-400 mb-2">
                System role: {role}
              </p>

              <ul className="text-sm space-y-1">
                {permissions.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-2"
                  >
                    <span
                      className="text-green-600"
                      aria-hidden="true"
                    >
                      ✔
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </div>

      <p className="text-xs text-gray-500 mt-6">
        Editing will be enabled once backend
        integration is complete.
      </p>
    </div>
  );
}
