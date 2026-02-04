import * as api from "../mocks/services/pricing.api";
import { useAuth } from "../providers/AuthProvider";
import { useTenant } from "../providers/TenantProvider";
import { evaluateWorkflow } from "../approvals/engine/evaluateWorkflow";
import { useApprovalService } from "./approvals.service";
import { useAuditService } from "./audit.service";

export function usePricingService() {
  const { user } = useAuth();
  const { tenant } = useTenant();
  const approvals = useApprovalService();
  const audit = useAuditService();

  const context = {
    permissions: user.permissions,
    tenantId: tenant.id,
  };

  const getPricing = () => api.fetchPricing(context);

  const discount = async (productId, percent) => {
    const res = await api.applyDiscount({
      ...context,
      productId,
      percent,
    });

    const workflow = evaluateWorkflow(
      "pricing.discount.apply",
      { percent }
    );

    if (res.requiresApproval && workflow) {
      await approvals.create({
        action: "pricing.discount.apply",
        steps: workflow.steps,
        currentStep: workflow.currentStep,
        meta: { productId, percent },
      });

      await audit.log({
        action: "pricing.discount.apply",
        entity: "Pricing",
        entityId: productId,
        status: "PENDING_APPROVAL",
        before: res.price,
        after: {
          ...res.price,
          discountedPrice: res.discounted,
        },
      });

      return { status: "PENDING_APPROVAL" };
    }

    await audit.log({
      action: "pricing.discount.apply",
      entity: "Pricing",
      entityId: productId,
      before: res.price,
      after: {
        ...res.price,
        discountedPrice: res.discounted,
      },
    });

    return { status: "APPLIED", discounted: res.discounted };
  };

  return { getPricing, discount };
}
