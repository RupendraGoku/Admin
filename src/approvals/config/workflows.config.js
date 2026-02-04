// src/approvals/config/workflows.config.js

export const WORKFLOWS = {
  USER_DISABLE: {
    trigger: "user.disable",
    steps: [
      { role: "SuperAdmin" },
    ],
  },

  DISCOUNT_APPLY: {
    trigger: "pricing.discount.apply",
    condition: ({ amount }) => amount > 20,
    steps: [
      { role: "WholesalerAdmin" },
      { role: "ManufacturerAdmin" },
    ],
  },

  REFUND_REQUEST: {
    trigger: "refund.request",
    condition: ({ amount }) => amount > 50000,
    steps: [
      { role: "FinanceAdmin" },
      { role: "SuperAdmin" },
    ],
  },
  INVENTORY_QUANTITY_CHANGE: {
  trigger: "inventory.quantity.change",
  condition: ({ delta }) => Math.abs(delta) > 100,
  steps: [
    { role: "ManufacturerAdmin" },
    { role: "SuperAdmin" },
  ],
},
PRICING_DISCOUNT_APPLY: {
  trigger: "pricing.discount.apply",
  condition: ({ percent }) => percent > 10,
  steps: [
    { role: "WholesalerAdmin" },
    { role: "ManufacturerAdmin" },
  ],
},
ORDER_BULK_APPROVAL: {
  trigger: "order.create",
  condition: ({ amount, type }) =>
    type === "BULK" && amount > 100000,
  steps: [
    { role: "ManufacturerAdmin" },
    { role: "SuperAdmin" },
  ],
},

ORDER_REFUND_APPROVAL: {
  trigger: "order.refund.request",
  condition: ({ amount }) => amount > 5000,
  steps: [
    { role: "WholesalerAdmin" },
    { role: "SuperAdmin" },
  ],
},


};
