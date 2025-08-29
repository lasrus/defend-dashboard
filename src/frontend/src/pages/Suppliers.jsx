import { useEffect, useState } from "react";

export default function Suppliers() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    fetch('/api/suppliers').then(r => r.json()).then(setRows).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h3 className="font-semibold mb-3">Suppliers</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-ds-muted">
              <tr>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Tier</th>
                <th className="py-2 pr-4">Risk</th>
                <th className="py-2 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4">{r.name}</td>
                  <td className="py-2 pr-4">{r.tier}</td>
                  <td className="py-2 pr-4">{r.risk}</td>
                  <td className="py-2 pr-4">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
