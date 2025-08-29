import { useEffect, useState } from "react";

export default function Assets() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    fetch('/api/assets').then(r => r.json()).then(setRows).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h3 className="font-semibold mb-3">Assets</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-ds-muted">
              <tr>
                <th className="py-2 pr-4">Asset</th>
                <th className="py-2 pr-4">Owner</th>
                <th className="py-2 pr-4">Classification</th>
                <th className="py-2 pr-4">Tags</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-white/5 hover:bg-white/5">
                  <td className="py-2 pr-4">{r.name}</td>
                  <td className="py-2 pr-4">{r.owner}</td>
                  <td className="py-2 pr-4">{r.classification}</td>
                  <td className="py-2 pr-4">{r.tags.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
