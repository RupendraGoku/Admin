// src/permissions/ability.js

export function hasPermission(userPermissions = [], permission) {
  if (!permission) return true;

  // Full access
  if (userPermissions.includes("*")) return true;

  return userPermissions.includes(permission);
}
