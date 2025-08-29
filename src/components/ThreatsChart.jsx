import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { day: "Mon", threats: 20 },
  { day: "Tue", threats: 40 },
  { day: "Wed", threats: 35 },
  { day: "Thu", threats: 60 },
  { day: "Fri", threats: 45 },
  { day: "Sat", threats: 80 },
  { day: "Sun", threats: 50 },
];

export default function ThreatsChart() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Threats per Day</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="threats" stroke="#6366f1" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
