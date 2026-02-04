import { useState } from "react";
import { MODULE_REGISTRY } from "../../registry/modules.registry";
import { TENANT_CONFIG } from "../../../config/tenant.config";
import { validateModules } from "../../registry/validateModules";

export default function ModulesSettings() {
  const tenantConfig = TENANT_CONFIG.tenant_1;

  const [enabled, setEnabled] = useState(
    tenantConfig.enabledModules
  );

  const toggle = (id) => {
    const next = enabled.includes(id)
      ? enabled.filter((m) => m !== id)
      : [...enabled, id];

    validateModules(next, MODULE_REGISTRY);
    setEnabled(next);
  };

  return (
    <div>
      <h1 className="text-lg font-semibold mb-4">
        Module Settings
      </h1>

      <div className="space-y-3">
        {Object.values(MODULE_REGISTRY).map(
          (mod) => (
            <label
              key={mod.id}
              className="flex items-center gap-3"
            >
              <input
                type="checkbox"
                checked={enabled.includes(mod.id)}
                onChange={() => toggle(mod.id)}
              />
              {mod.label}
            </label>
          )
        )}
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Dependencies are enforced automatically.
      </p>
    </div>
  );
}
