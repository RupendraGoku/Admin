import { delay } from "../latency";
import { PRICING } from "../db/pricing.db";
import { hasPermission } from "../../permissions/ability";

export async function fetchPricing({ permissions, tenantId }) {
  await delay();
  if (!hasPermission(permissions, "pricing.read")) {
    throw new Error("PERMISSION_DENIED");
  }
  return PRICING.filter(p => p.tenantId === tenantId);
}

export async function applyDiscount({
  permissions,
  tenantId,
  productId,
  percent,
}) {
  await delay();

  if (!hasPermission(permissions, "pricing.discount.apply")) {
    throw new Error("PERMISSION_DENIED");
  }

  const price = PRICING.find(
    p => p.productId === productId && p.tenantId === tenantId
  );

  if (!price) throw new Error("NOT_FOUND");

  const discounted =
    price.resalePrice * (1 - percent / 100);

  if (discounted < price.floorPrice) {
    throw new Error("FLOOR_PRICE_VIOLATION");
  }

  return { price, discounted, requiresApproval: percent > price.maxDiscountPercent };
}
