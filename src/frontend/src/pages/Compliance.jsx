import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Compliance() {
  const [data, setData] = useState({ coverage: [], controls: [] });
  useEffect(() => {
    fetch('/api/compliance').then(r => r.json()).then(setData).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card p-5"><div className="card-header">ISO 27001</div><div className="metric">{data.coverage?.find(x=>x.name==='ISO 27001')?.score ?? '—'}%</div></div>
        <div className="card p-5"><div className="card-header">SOC 2</div><div className="metric">{data.coverage?.find(x=>x.name==='SOC 2')?.score ?? '—'}%</div></div>
        <div className="card p-5"><div className="card-header">NIST</div><div className="metric">{data.coverage?.find(x=>x.name==='NIST')?.score ?? '—'}%</div></div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold mb-3">Controls Coverage</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.controls}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="control" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="passed" stackId="a" fill="#10b981" />
              <Bar dataKey="failed" stackId="a" fill="#ef4444" />
              <Bar dataKey="partial" stackId="a" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
