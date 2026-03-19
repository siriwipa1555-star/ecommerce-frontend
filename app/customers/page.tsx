import CustomerForm from "@/components/CustomerForm";
import DataTable from "@/components/DataTable";
import { fetchCustomers, Customer } from "@/lib/api";

export default async function CustomersPage() {
  let customers: Customer[] = [];
  let error = "";

  try {
    customers = await fetchCustomers();
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load customers";
  }

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "created_at", label: "Created At" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Customers</h1>
      <CustomerForm />
      {error ? <p className="text-red-600">{error}</p> : <DataTable columns={columns} data={customers} />}
    </div>
  );
}