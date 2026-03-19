type Column<T> = {
    key: string;
    label: string;
    render?: (row: T) => React.ReactNode;
  };
  
  type DataTableProps<T> = {
    columns: Column<T>[];
    data: T[];
  };
  
  export default function DataTable<T extends { id?: number | string }>({
    columns,
    data,
  }: DataTableProps<T>) {
    return (
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="border px-4 py-2 text-left">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="border px-4 py-4 text-center text-gray-500"
                >
                  No data found
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr key={row.id ?? index}>
                  {columns.map((col) => (
                    <td key={col.key} className="border px-4 py-2">
                      {col.render
                        ? col.render(row)
                        : String((row as Record<string, unknown>)[col.key] ?? "")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  }