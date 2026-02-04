import * as api from "../mocks/services/inventory.api";
import { useAuth } from "../providers/AuthProvider";
import { useTenant } from "../providers/TenantProvider";
import { evaluateWorkflow } from "../approvals/engine/evaluateWorkflow";
import { useApprovalService } from "./approvals.service";
import { useAuditService } from "./audit.service";

export function useInventoryService() {
  const { user } = useAuth();
  const { tenant } = useTenant();
  const approvalService = useApprovalService();
  const audit = useAuditService();

  const context = {
    permissions: user.permissions,
    tenantId: tenant.id,
  };

  const getInventory = () =>
    api.fetchInventory(context);

  const changeQuantity = async (
    inventoryId,
    delta
  ) => {
    const result = await api.updateQuantity({
      ...context,
      inventoryId,
      delta,
    });

    const workflow = evaluateWorkflow(
      "inventory.quantity.change",
      { delta }
    );

    if (result.requiresApproval && workflow) {
      await approvalService.create({
        action: "inventory.quantity.change",
        steps: workflow.steps,
        currentStep: workflow.currentStep,
        meta: {
          inventoryId,
          delta,
        },
      });

      await audit.log({
        action: "inventory.quantity.change",
        entity: "Inventory",
        entityId: inventoryId,
        status: "PENDING_APPROVAL",
        before: result.item,
        after: {
          ...result.item,
          quantity: result.newQuantity,
        },
      });

      return { status: "PENDING_APPROVAL" };
    }

    // Immediate apply
    result.item.quantity = result.newQuantity;

    await audit.log({
      action: "inventory.quantity.change",
      entity: "Inventory",
      entityId: inventoryId,
      before: result.item,
      after: { ...result.item },
    });

    return { status: "UPDATED" };
  };

  return { getInventory, changeQuantity };
}
