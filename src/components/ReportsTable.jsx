export default function ReportsTable() {
  const rows = [
    { id: 1, name: "Report A", status: "Compliant", date: "2025-08-01" },
    { id: 2, name: "Report B", status: "Non-Compliant", date: "2025-08-02" },
    { id: 3, name: "Report C", status: "Compliant", date: "2025-08-03" },
    { id: 4, name: "Report D", status: "Compliant", date: "2025-08-04" },
  ];

  return (
    <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
      <thead className="bg-blue-50">
        <tr>
          <th className="px-4 py-2 text-left text-gray-600">ID</th>
          <th className="px-4 py-2 text-left text-gray-600">Name</th>
          <th className="px-4 py-2 text-left text-gray-600">Status</th>
          <th className="px-4 py-2 text-left text-gray-600">Date</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className="border-t">
            <td className="px-4 py-2">{row.id}</td>
            <td className="px-4 py-2">{row.name}</td>
            <td className={`px-4 py-2 font-semibold ${
              row.status === "Compliant" ? "text-green-600" : "text-red-600"
            }`}>
              {row.status}
            </td>
            <td className="px-4 py-2">{row.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
