import React from "react";
import MetricCard from "../components/MetricCard";
import ThreatsChart from "../components/ThreatsChart";
import SeverityPie from "../components/SeverityPie";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard title="Threats Today" value="125" color="text-red-600" note="+15% vs yesterday" />
        <MetricCard title="Active Sensors" value="38" color="text-green-600" note="All systems operational" />
        <MetricCard title="Response Time" value="2.5s" color="text-indigo-600" note="Average response" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ThreatsChart />
        <SeverityPie />
      </div>
    </div>
  );
}
