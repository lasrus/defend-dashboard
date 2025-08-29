import React from "react";

export default function CustomerTrust() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-sky-700">Customer Trust</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800">Trust Score</h2>
          <p className="text-5xl font-bold text-sky-600 mt-4">92%</p>
          <p className="text-gray-500 mt-2">High customer confidence</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800">Reports</h2>
          <p className="text-5xl font-bold text-sky-600 mt-4">37</p>
          <p className="text-gray-500 mt-2">Submitted this quarter</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800">Feedback</h2>
          <p className="text-5xl font-bold text-sky-600 mt-4">85%</p>
          <p className="text-gray-500 mt-2">Positive responses</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Feedback</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="border-b p-2">Customer</th>
              <th className="border-b p-2">Feedback</th>
              <th className="border-b p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b p-2">Acme Corp</td>
              <td className="border-b p-2 text-green-600">Very satisfied</td>
              <td className="border-b p-2">2025-08-20</td>
            </tr>
            <tr>
              <td className="border-b p-2">CyberTech</td>
              <td className="border-b p-2 text-yellow-600">Neutral</td>
              <td className="border-b p-2">2025-08-18</td>
            </tr>
            <tr>
              <td className="border-b p-2">DataSecure</td>
              <td className="border-b p-2 text-red-600">Needs improvement</td>
              <td className="border-b p-2">2025-08-15</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
