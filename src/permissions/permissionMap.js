export const ROLE_PERMISSIONS = {
  SuperAdmin: [
    "*",
    "audit.read",
     "export.all",
  ],

 ManufacturerAdmin: [
  "product.read",
  "product.create",
  "inventory.read",
  "inventory.update",
  "pricing.base.set",
  "pricing.base.set",
  "pricing.floor.set",
  "pricing.read",
   "order.read",
  "order.approve",
  "order.refund.approve",
  "export.products",
  "export.inventory",
  "export.orders",
],

WholesalerAdmin: [
  "product.read",
  "inventory.read",
  "pricing.resale.set",
  "pricing.read",
   "order.read",
  "order.create",
  "order.approve",
  "export.orders",
],

SellerAdmin: [
  "product.read",
  "inventory.read",
  "pricing.read",
  "pricing.discount.apply",
  "order.read",
  "order.create",
  "export.orders",
],

};
