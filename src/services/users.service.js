// src/services/user.service.js

import { queryCache, invalidateCache } from "./cache/queryCache";

/* =============================
   MOCK API
============================= */
const mockFetchUsers = async ({ page, limit, filters }) => {
  await new Promise((r) => setTimeout(r, 300));

  return {
    rows: Array.from({ length: limit }).map((_, i) => ({
      id: `u_${page}_${i}`,
      name: `User ${page}-${i}`,
      email: `user${i}@demo.com`,
      role: "SellerAdmin",
      active: Math.random() > 0.3,
    })),
    total: 200,
  };
};

/* =============================
   USER SERVICE HOOK
============================= */
export function useUserService() {
  const getUsers = async ({ page, limit, filters }) => {
    const key = `users:${page}:${limit}:${JSON.stringify(filters)}`;

    return queryCache(
      key,
      () => mockFetchUsers({ page, limit, filters }),
      { ttl: 20_000 }
    );
  };

  const toggleStatus = async (id) => {
    invalidateCache("users:");
    await new Promise((r) => setTimeout(r, 200));
  };

  const updateRole = async ({ id, role }) => {
    invalidateCache("users:");
    await new Promise((r) => setTimeout(r, 200));
  };

  const resetPassword = async (id) => {
    await new Promise((r) => setTimeout(r, 300));
  };

  return {
    getUsers,
    toggleStatus,
    updateRole,
    resetPassword,
  };
}
