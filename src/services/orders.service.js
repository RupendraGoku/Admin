import * as api from "../mocks/services/orders.api";
import { useAuth } from "../app/providers/AuthProvider";
import { useTenant } from "../app/providers/TenantProvider";
import { evaluateWorkflow } from "../approvals/engine/evaluateWorkflow";
import { useApprovalService } from "./approvals.service";
import { useAuditService } from "./audit.service";

export function useOrderService() {
  const { user } = useAuth();
  const { tenant } = useTenant();
  const approvals = useApprovalService();
  const audit = useAuditService();

  const context = {
    permissions: user.permissions,
    tenantId: tenant.id,
  };

  const getOrders = () => api.fetchOrders(context);

  const create = async (payload) => {
    const workflow = evaluateWorkflow(
      "order.create",
      payload
    );

    const order = await api.createOrder({
      ...context,
      payload,
    });

    if (workflow) {
      await approvals.create({
        action: "order.create",
        steps: workflow.steps,
        currentStep: workflow.currentStep,
        meta: order,
      });

      await audit.log({
        action: "order.create",
        entity: "Order",
        entityId: order.id,
        status: "PENDING_APPROVAL",
        after: order,
      });

      return { status: "PENDING_APPROVAL" };
    }

    await audit.log({
      action: "order.create",
      entity: "Order",
      entityId: order.id,
      after: order,
    });

    return { status: "CREATED" };
  };

  const refund = async (order) => {
    const workflow = evaluateWorkflow(
      "order.refund.request",
      order
    );

    await api.requestRefund({
      permissions: context.permissions,
      orderId: order.id,
    });

    if (workflow) {
      await approvals.create({
        action: "order.refund.request",
        steps: workflow.steps,
        currentStep: workflow.currentStep,
        meta: order,
      });
    }

    await audit.log({
      action: "order.refund.request",
      entity: "Order",
      entityId: order.id,
      status: workflow ? "PENDING_APPROVAL" : "REQUESTED",
    });
  };

  return { getOrders, create, refund };
}
