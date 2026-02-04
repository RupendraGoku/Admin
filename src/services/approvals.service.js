// src/services/approvals.service.js

import * as api from "../mocks/services/approvals.api";
import { useAuth } from "../providers/AuthProvider";

export function useApprovalService() {
  const { user } = useAuth();

  return {
    getQueue: () => api.fetchApprovals({ role: user.role }),
    approve: (id) =>
      api.approve({ approvalId: id, role: user.role }),
    create: api.createApproval,
  };
}
