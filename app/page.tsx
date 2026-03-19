import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">E-Commerce Dashboard</h1>
      <p className="text-gray-600">
        Manage customers, products, and orders from this frontend.
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link href="/customers" className="rounded-lg border bg-white p-6 hover:shadow">
          <h2 className="text-xl font-semibold">Customers</h2>
          <p className="text-gray-600">View and add customers</p>
        </Link>

        <Link href="/products" className="rounded-lg border bg-white p-6 hover:shadow">
          <h2 className="text-xl font-semibold">Products</h2>
          <p className="text-gray-600">View and add products</p>
        </Link>

        <Link href="/orders" className="rounded-lg border bg-white p-6 hover:shadow">
          <h2 className="text-xl font-semibold">Orders</h2>
          <p className="text-gray-600">View all orders</p>
        </Link>

        <Link href="/create-order" className="rounded-lg border bg-white p-6 hover:shadow">
          <h2 className="text-xl font-semibold">Create Order</h2>
          <p className="text-gray-600">Create a new order</p>
        </Link>
      </div>
    </div>
  );
}