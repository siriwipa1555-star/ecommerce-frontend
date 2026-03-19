import DataTable from "@/components/DataTable";
import { fetchOrders, Order } from "@/lib/api";

export default async function OrdersPage() {
  let orders: Order[] = [];
  let error = "";

  try {
    orders = await fetchOrders();
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load orders";
  }

  const columns = [
    { key: "id", label: "Order ID" },
    { key: "customer_id", label: "Customer ID" },
    { key: "total", label: "Total" },
    { key: "status", label: "Status" },
    { key: "created_at", label: "Created At" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Orders</h1>
      {error ? <p className="text-red-600">{error}</p> : <DataTable columns={columns} data={orders} />}
    </div>
  );
}