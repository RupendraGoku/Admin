// src/approvals/engine/evaluateWorkflow.js

import { WORKFLOWS } from "../config/workflows.config";

export function evaluateWorkflow(action, payload) {
  const workflow = Object.values(WORKFLOWS).find(
    (wf) =>
      wf.trigger === action &&
      (!wf.condition || wf.condition(payload))
  );

  if (!workflow) return null;

  return {
    steps: workflow.steps,
    currentStep: 0,
    status: "PENDING",
  };
}
