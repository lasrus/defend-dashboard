import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

export default function Home() {
  const [data, setData] = useState({ metrics: {}, trend: [], severity: [] });

  useEffect(() => {
    fetch('/api/overview').then(r => r.json()).then(setData).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card p-5">
          <div className="card-header">Threats Today</div>
          <div className="metric text-ds-danger">{data.metrics?.threatsToday ?? '—'}</div>
          <div className="text-ds-muted mt-1">{data.metrics?.delta ?? ''}</div>
        </div>
        <div className="card p-5">
          <div className="card-header">Active Sensors</div>
          <div className="metric text-ds-success">{data.metrics?.sensors ?? '—'}</div>
          <div className="text-ds-muted mt-1">{data.metrics?.sensorsNote ?? ''}</div>
        </div>
        <div className="card p-5">
          <div className="card-header">Avg Response</div>
          <div className="metric text-ds-primary">{data.metrics?.avgResponse ?? '—'}</div>
          <div className="text-ds-muted mt-1">Seconds</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Threats per Day</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="threats" stroke="#6d83f2" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold mb-3">Threat Severity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.severity} dataKey="value" nameKey="name" outerRadius={90} label>
                  {data.severity.map((_, idx) => (
                    <Cell key={idx} fill={['#ef4444','#f97316','#eab308','#10b981'][idx % 4]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
