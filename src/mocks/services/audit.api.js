import { AUDIT_LOGS } from "../db/audit.db";
import { delay } from "../latency";

export async function fetchAuditLogs(filters = {}) {
  await delay(300);

  let data = [...AUDIT_LOGS];

  const { action, actor, from, to } = filters;

  if (action) {
    data = data.filter((l) => l.action === action);
  }

  if (actor) {
    data = data.filter((l) =>
      l.actor.role.toLowerCase().includes(actor.toLowerCase())
    );
  }

  if (from) {
    data = data.filter(
      (l) => new Date(l.createdAt) >= new Date(from)
    );
  }

  if (to) {
    data = data.filter(
      (l) => new Date(l.createdAt) <= new Date(to)
    );
  }

  return data;
}
