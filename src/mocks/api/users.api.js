import { USERS } from "../db/users.db";
import { hasPermission } from "../../permissions/ability";
import { delay } from "../latency";

/**
 * Fetch paginated users (LIST ONLY)
 */
export async function fetchUsers({
  permissions,
  tenantId,
  page = 1,
  limit = 20,
  filters = {},
}) {
  await delay(300);

  if (!hasPermission(permissions, "user.read")) {
    throw new Error("PERMISSION_DENIED");
  }

  let data = USERS.filter(
    (u) => u.tenantId === tenantId
  );

  // Apply filters (safe, generic)
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      data = data.filter((u) =>
        String(u[key])
          .toLowerCase()
          .includes(String(value).toLowerCase())
      );
    }
  });

  const total = data.length;

  // Pagination
  const start = (page - 1) * limit;
  const rows = data.slice(start, start + limit);

  return { rows, total };
}

/**
 * Toggle user active / inactive
 */
export async function toggleUserStatus({
  permissions,
  tenantId,
  id,
}) {
  await delay(400);

  if (!hasPermission(permissions, "user.update")) {
    throw new Error("PERMISSION_DENIED");
  }

  const user = USERS.find(
    (u) => u.id === id && u.tenantId === tenantId
  );

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  // Simulate random failure (10%)
  if (Math.random() < 0.1) {
    throw new Error("NETWORK_ERROR");
  }

  user.active = !user.active;

  return { ...user };
}

/**
 * Inline role update
 */
export async function updateUserRole({
  permissions,
  tenantId,
  id,
  role,
}) {
  await delay(350);

  if (!hasPermission(permissions, "user.update")) {
    throw new Error("PERMISSION_DENIED");
  }

  const user = USERS.find(
    (u) => u.id === id && u.tenantId === tenantId
  );

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  user.role = role;

  return { ...user };
}

/**
 * Reset user password (mock)
 */
export async function resetUserPassword({
  permissions,
  tenantId,
  id,
}) {
  await delay(300);

  if (!hasPermission(permissions, "user.update")) {
    throw new Error("PERMISSION_DENIED");
  }

  const user = USERS.find(
    (u) => u.id === id && u.tenantId === tenantId
  );

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  return {
    success: true,
    message: `Password reset link sent to ${user.email}`,
  };
}
