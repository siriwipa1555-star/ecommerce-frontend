import ProductForm from "@/components/ProductForm";
import DataTable from "@/components/DataTable";
import { fetchProducts, Product } from "@/lib/api";

export default async function ProductsPage() {
  let products: Product[] = [];
  let error = "";

  try {
    products = await fetchProducts();
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load products";
  }

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Product Name" },
    { key: "price", label: "Price" },
    { key: "stock", label: "Stock" },
    { key: "created_at", label: "Created At" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Products</h1>
      <ProductForm />
      {error ? <p className="text-red-600">{error}</p> : <DataTable columns={columns} data={products} />}
    </div>
  );
}