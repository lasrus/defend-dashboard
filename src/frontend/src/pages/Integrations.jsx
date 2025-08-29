import { useEffect, useState } from "react";

export default function Integrations() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    fetch('/api/integrations').then(r => r.json()).then(setRows).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h3 className="font-semibold mb-3">Integrations</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {rows.map((i) => (
            <div key={i.id} className="card p-4">
              <div className="text-lg font-semibold">{i.name}</div>
              <div className="text-ds-muted text-sm">{i.description}</div>
              <div className="mt-3">
                <span className={`px-2 py-1 rounded text-xs ${i.connected ? 'bg-ds-success/20 text-ds-success' : 'bg-ds-warn/20 text-ds-warn'}`}>
                  {i.connected ? 'Connected' : 'Not connected'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
