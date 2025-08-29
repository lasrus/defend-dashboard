import { useEffect, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function CustomerTrust() {
  const [data, setData] = useState({ nps: [], incidents: [] });
  useEffect(() => {
    fetch('/api/trust').then(r => r.json()).then(setData).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="card-header">NPS Trend</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.nps}>
                <XAxis dataKey="month" /><YAxis /><Tooltip />
                <Area type="monotone" dataKey="score" fill="#6d83f2" stroke="#6d83f2" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <div className="card-header">Incidents</div>
          <ul className="text-sm text-ds-muted space-y-2">
            {data.incidents.map((i, idx) => (
              <li key={idx} className="border-t border-white/5 pt-2">{i.date} — {i.summary}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
