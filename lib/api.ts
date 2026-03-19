const API_BASE = "https://ecommerce-api-ashen.vercel.app/api";

export type Customer = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

export type Product = {
  id: number;
  name: string;
  price: string;
  stock: number;
  created_at: string;
};

export type Order = {
  id: number;
  customer_id: number;
  total: string;
  status: string;
  created_at: string;
};

export async function fetchCustomers(): Promise<Customer[]> {
  const res = await fetch(`${API_BASE}/customers`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch customers");
  return res.json();
}

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/products`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function fetchOrders(): Promise<Order[]> {
  const res = await fetch(`${API_BASE}/orders`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
}

export async function createCustomer(data: {
  name: string;
  email: string;
}) {
  const res = await fetch(`${API_BASE}/customers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.error || "Failed to create customer");
  return result;
}

export async function createProduct(data: {
  name: string;
  price: number;
  stock: number;
}) {
  const res = await fetch(`${API_BASE}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.error || "Failed to create product");
  return result;
}

export async function createOrder(data: {
  customer_id: number;
  status: string;
  items: { product_id: number; quantity: number }[];
}) {
  const res = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.error || "Failed to create order");
  return result;
}

export async function deleteCustomer(id: number) {
  const res = await fetch(`${API_BASE}/customers/${id}`, {
    method: "DELETE",
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.error || "Failed to delete customer");
  return result;
}

export async function deleteProduct(id: number) {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: "DELETE",
  });

  const result = await res.json();
  if (!res.ok) throw new Error(result.error || "Failed to delete product");
  return result;
}