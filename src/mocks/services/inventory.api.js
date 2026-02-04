import { delay } from "../latency";
import { INVENTORY } from "../db/inventory.db";
import { hasPermission } from "../../permissions/ability";

export async function fetchInventory({
  permissions,
  tenantId,
}) {
  await delay();

  if (!hasPermission(permissions, "inventory.read")) {
    throw new Error("PERMISSION_DENIED");
  }

  return INVENTORY.filter(
    (i) => i.tenantId === tenantId
  );
}

export async function updateQuantity({
  permissions,
  tenantId,
  inventoryId,
  delta,
}) {
  await delay();

  if (!hasPermission(permissions, "inventory.update")) {
    throw new Error("PERMISSION_DENIED");
  }

  const item = INVENTORY.find(
    (i) =>
      i.id === inventoryId && i.tenantId === tenantId
  );

  if (!item) throw new Error("NOT_FOUND");

  return {
    item,
    requiresApproval:
      Math.abs(delta) >
      item.maxChangeWithoutApproval,
    newQuantity: item.quantity + delta,
  };
}
