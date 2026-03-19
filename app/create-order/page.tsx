import OrderForm from "@/components/OrderForm";

export default function CreateOrderPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Create Order</h1>
      <OrderForm />
    </div>
  );
}