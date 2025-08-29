import React from "react";

export default function Suppliers() {
  const suppliers = [
    { name: "Supplier A", risk: "Low", status: "Active" },
    { name: "Supplier B", risk: "Medium", status: "Review" },
    { name: "Supplier C", risk: "High", status: "Inactive" },
  ];

  const riskColors = {
    Low: "text-green-600",
    Medium: "text-yellow-600",
    High: "text-red-600",
  };

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen">
      <h1 className="text-2xl font-bold text-blue-900 mb-6">Suppliers</h1>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Supplier Risk Overview
        </h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-200 text-left">
              <th className="p-3">Name</th>
              <th className="p-3">Risk</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s, i) => (
              <tr key={i} className="border-t">
                <td className="p-3">{s.name}</td>
                <td className={`p-3 font-semibold ${riskColors[s.risk]}`}>
                  {s.risk}
                </td>
                <td className="p-3">{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
