import React from "react";

const PacketTable = ({ packets }) => (
  <div className="overflow-x-auto mt-6">
    <table className="min-w-full table-auto text-sm border-collapse border border-gray-300">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-3 text-left">Time</th>
          <th className="p-3 text-left">Source IP</th>
          <th className="p-3 text-left">Destination IP</th>
          <th className="p-3 text-left">Protocol</th>
          <th className="p-3 text-left">Length</th>
        </tr>
      </thead>
      <tbody>
        {packets.map((pkt, idx) => (
          <tr key={idx} className="hover:bg-gray-50">
            <td className="p-3">{pkt.time}</td>
            <td className="p-3">{pkt.src}</td>
            <td className="p-3">{pkt.dst}</td>
            <td className="p-3">{pkt.protocol}</td>
            <td className="p-3">{pkt.length}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default PacketTable;
