export let ORDERS = [
  {
    id: "ord_001",
    tenantId: "tenant_1",
    type: "BULK",
    buyerRole: "WholesalerAdmin",
    sellerRole: "ManufacturerAdmin",
    amount: 250000,
    status: "PLACED",
    logistics: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: "ord_002",
    tenantId: "tenant_1",
    type: "RETAIL",
    buyerRole: "Customer",
    sellerRole: "SellerAdmin",
    amount: 2500,
    status: "DELIVERED",
    logistics: {
      partner: "BlueDart",
      trackingId: "BD12345",
    },
    createdAt: new Date().toISOString(),
  },
];
