/**
 * UI-only role label resolver
 * Never affects permissions or backend payloads
 */
export function getRoleLabel(role, tenantConfig) {
  if (!role) return "";
  return tenantConfig?.roleAliases?.[role] || role;
}
