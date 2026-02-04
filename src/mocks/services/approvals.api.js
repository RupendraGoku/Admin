// src/mocks/services/approvals.api.js

import { delay } from "../latency";
import { APPROVALS } from "../db/approvals.db";

export async function createApproval(payload) {
  await delay();

  const record = {
    id: crypto.randomUUID(),
    ...payload,
    status: "PENDING",
    createdAt: new Date().toISOString(),
  };

  APPROVALS.push(record);
  return record;
}

export async function fetchApprovals({ role }) {
  await delay();
  return APPROVALS.filter(
    (a) => a.steps[a.currentStep]?.role === role
  );
}

export async function approve({ approvalId, role }) {
  await delay();

  const approval = APPROVALS.find((a) => a.id === approvalId);
  if (!approval) throw new Error("NOT_FOUND");

  approval.currentStep += 1;

  if (approval.currentStep >= approval.steps.length) {
    approval.status = "APPROVED";
  }

  return approval;
}
