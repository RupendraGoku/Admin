import { delay } from "../latency";
import { ORDERS } from "../db/orders.db";
import { hasPermission } from "../../permissions/ability";

export async function fetchOrders({
  permissions,
  tenantId,
}) {
  await delay();

  if (!hasPermission(permissions, "order.read")) {
    throw new Error("PERMISSION_DENIED");
  }

  return ORDERS.filter(o => o.tenantId === tenantId);
}

export async function createOrder({
  permissions,
  tenantId,
  payload,
}) {
  await delay();

  if (!hasPermission(permissions, "order.create")) {
    throw new Error("PERMISSION_DENIED");
  }

  const order = {
    id: crypto.randomUUID(),
    tenantId,
    ...payload,
    status: "PLACED",
    createdAt: new Date().toISOString(),
  };

  ORDERS.push(order);
  return order;
}

export async function requestRefund({
  permissions,
  orderId,
}) {
  await delay();

  if (!hasPermission(permissions, "order.refund.request")) {
    throw new Error("PERMISSION_DENIED");
  }

  const order = ORDERS.find(o => o.id === orderId);
  if (!order) throw new Error("NOT_FOUND");

  order.status = "REFUND_REQUESTED";
  return order;
}
