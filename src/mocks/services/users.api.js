export async function fetchUsers({
  permissions,
  tenantId,
  page = 1,
  limit = 20,
  filters = {},
}) {
  await delay();

  if (!hasPermission(permissions, "user.read")) {
    throw new Error("PERMISSION_DENIED");
  }

  let data = USERS.filter(
    (u) => u.tenantId === tenantId
  );

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      data = data.filter(
        (u) => String(u[key]) === String(value)
      );
    }
  });

  const total = data.length;
  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    rows: data.slice(start, end),
    total,
    page,
    limit,
  };
}
