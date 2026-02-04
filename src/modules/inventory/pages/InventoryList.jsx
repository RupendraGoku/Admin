import { useEffect, useState } from "react";
import { useInventoryService } from "../../../services/inventory.service";
import { useCan } from "../../../permissions/useCan";

export default function InventoryList() {
  const { can } = useCan();
  const { getInventory, changeQuantity } =
    useInventoryService();

  const [items, setItems] = useState([]);

  useEffect(() => {
    getInventory().then(setItems);
  }, []);

  const handleChange = async (id, delta) => {
    const res = await changeQuantity(id, delta);
    if (res.status === "UPDATED") {
      setItems(await getInventory());
    }
  };

  return (
    <div>
      <h1 className="text-lg font-semibold mb-4">
        Inventory
      </h1>

      <table className="w-full text-sm border">
        <thead>
          <tr className="border-b">
            <th>Product</th>
            <th>Location</th>
            <th>Quantity</th>
            {can("inventory.update") && <th>Change</th>}
          </tr>
        </thead>

        <tbody>
          {items.map((i) => (
            <tr key={i.id} className="border-b text-center">
              <td>{i.productName}</td>
              <td>{i.location}</td>
              <td>{i.quantity}</td>

              {can("inventory.update") && (
                <td className="space-x-2">
                  <button
                    onClick={() =>
                      handleChange(i.id, +10)
                    }
                    className="border px-2"
                  >
                    +10
                  </button>
                  <button
                    onClick={() =>
                      handleChange(i.id, -10)
                    }
                    className="border px-2"
                  >
                    -10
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
