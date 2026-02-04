// src/audit/types.js

export const AUDIT_ACTIONS = {
  USER_CREATE: "user.create",
  USER_DISABLE: "user.disable",
  USER_ENABLE: "user.enable",
  ORDER_APPROVE: "order.approve",
  PERMISSION_CHANGE: "permission.change",
};

export function createAuditEvent({
  actor,
  action,
  entity,
  entityId,
  before,
  after,
  status = "SUCCESS",
}) {
  return {
    id: crypto.randomUUID(),
    actor,               // user id + role
    action,
    entity,
    entityId,
    before,
    after,
    status,
    ip: "192.168.1.1",   // mocked
    device: "Chrome / Windows",
    createdAt: new Date().toISOString(),
  };
}
