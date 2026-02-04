import { useEffect, useState } from "react";
import { usePricingService } from "../../../services/pricing.service";
import { useCan } from "../../../permissions/useCan";

export default function PricingList() {
  const { can } = useCan();
  const { getPricing, discount } = usePricingService();
  const [items, setItems] = useState([]);

  useEffect(() => {
    getPricing().then(setItems);
  }, []);

  const apply = async (productId, percent) => {
    await discount(productId, percent);
  };

  return (
    <div>
      <h1 className="text-lg font-semibold mb-4">Pricing</h1>

      <table className="w-full text-sm border">
        <thead>
          <tr>
            <th>Product</th>
            <th>Base</th>
            <th>Resale</th>
            <th>Floor</th>
            {can("pricing.discount.apply") && <th>Discount</th>}
          </tr>
        </thead>
        <tbody>
          {items.map(p => (
            <tr key={p.id} className="text-center">
              <td>{p.productId}</td>
              <td>{p.basePrice}</td>
              <td>{p.resalePrice}</td>
              <td>{p.floorPrice}</td>
              {can("pricing.discount.apply") && (
                <td>
                  <button
                    onClick={() => apply(p.productId, 5)}
                    className="border px-2"
                  >
                    -5%
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
