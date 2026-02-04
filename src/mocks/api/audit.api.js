import { AUDIT_LOGS } from "../db/audit.db";
import { delay } from "../latency";
import { hasPermission } from "../../permissions/ability";

export async function fetchAuditLogs({
  permissions,
  tenantId,
  page = 1,
  limit = 20,
  filters = {},
}) {
  await delay(300);

  if (!hasPermission(permissions, "audit.read")) {
    throw new Error("PERMISSION_DENIED");
  }

  let data = AUDIT_LOGS.filter(
    (log) => log.tenantId === tenantId
  );

  // Action filter
  if (filters.action) {
    data = data.filter(
      (log) => log.action === filters.action
    );
  }

  // Actor filter (email or name)
  if (filters.actor) {
    const q = filters.actor.toLowerCase();
    data = data.filter(
      (log) =>
        log.actor.email.toLowerCase().includes(q) ||
        log.actor.name.toLowerCase().includes(q)
    );
  }

  // Date range filter
  if (filters.fromDate) {
    data = data.filter(
      (log) =>
        new Date(log.timestamp) >=
        new Date(filters.fromDate)
    );
  }

  if (filters.toDate) {
    data = data.filter(
      (log) =>
        new Date(log.timestamp) <=
        new Date(filters.toDate)
    );
  }

  const total = data.length;
  const start = (page - 1) * limit;
  const rows = data.slice(start, start + limit);

  return { rows, total };
}
