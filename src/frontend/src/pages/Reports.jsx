import { useEffect, useState } from "react";

export default function Reports() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    fetch('/api/reports').then(r => r.json()).then(setRows).catch(console.error);
  }, []);
  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h3 className="font-semibold mb-3">Reports</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-ds-muted">
              <tr>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Owner</th>
                <th className="py-2 pr-4">Updated</th>
                <th className="py-2 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4">{r.name}</td>
                  <td className="py-2 pr-4">{r.type}</td>
                  <td className="py-2 pr-4">{r.owner}</td>
                  <td className="py-2 pr-4">{r.updated}</td>
                  <td className="py-2 pr-4">
                    <span className={`px-2 py-1 rounded text-xs ${r.status === 'Passed' ? 'bg-ds-success/20 text-ds-success' : 'bg-ds-warn/20 text-ds-warn'}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
