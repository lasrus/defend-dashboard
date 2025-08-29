import React from "react";

export default function Assets() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-800">Assets</h1>
      <p className="text-gray-600">Overview of managed assets and infrastructure.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-800">Total Assets</h2>
          <p className="text-4xl font-bold text-blue-600 mt-4">142</p>
          <p className="text-gray-500 mt-2">+8 new this week</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-800">Critical Assets</h2>
          <p className="text-4xl font-bold text-red-600 mt-4">17</p>
          <p className="text-gray-500 mt-2">Require monitoring</p>
        </div>
      </div>

      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Assets List</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="border-b p-2">ID</th>
              <th className="border-b p-2">Name</th>
              <th className="border-b p-2">Type</th>
              <th className="border-b p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-b p-2">1</td>
              <td className="border-b p-2">Web Server</td>
              <td className="border-b p-2">Server</td>
              <td className="border-b p-2 text-green-600">Active</td>
            </tr>
            <tr>
              <td className="border-b p-2">2</td>
              <td className="border-b p-2">Database</td>
              <td className="border-b p-2">SQL</td>
              <td className="border-b p-2 text-red-600">Issue</td>
            </tr>
            <tr>
              <td className="border-b p-2">3</td>
              <td className="border-b p-2">Firewall</td>
              <td className="border-b p-2">Network</td>
              <td className="border-b p-2 text-green-600">Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
