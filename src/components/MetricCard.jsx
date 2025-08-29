import React from "react";

export default function MetricCard({ title, value, color, note }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <p className={`text-5xl font-bold mt-4 ${color}`}>{value}</p>
      <p className="text-gray-500 mt-2">{note}</p>
    </div>
  );
}
