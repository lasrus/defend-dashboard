import ComplianceChart from "../components/ComplianceChart";
import ActivityTrend from "../components/ActivityTrend";
import ReportsTable from "../components/ReportsTable";

export default function Reports() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-blue-900">Reports</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">Total Reports</h2>
          <p className="text-4xl font-bold text-blue-600 mt-2">48</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">Passed Compliance</h2>
          <p className="text-4xl font-bold text-green-600 mt-2">92%</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700">Failed Checks</h2>
          <p className="text-4xl font-bold text-red-600 mt-2">8%</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Compliance Overview</h2>
          <ComplianceChart />
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Activity Trend</h2>
          <ActivityTrend />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Detailed Reports</h2>
        <ReportsTable />
      </div>
    </div>
  );
}
