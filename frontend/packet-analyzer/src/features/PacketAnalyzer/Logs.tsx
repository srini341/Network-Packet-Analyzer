import React, { useState } from "react";

function Logs({ packets, clearLogs }: { packets: any[]; clearLogs: () => void }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterProtocol, setFilterProtocol] = useState<string>("");

  const filteredPackets = packets.filter((pkt) => {
    return (
      pkt.protocol.includes(filterProtocol) &&
      (pkt.src.includes(searchQuery) || pkt.dst.includes(searchQuery) || pkt.id.toString().includes(searchQuery))
    );
  });

  return (
    <div>
      <h2>Packet Logs</h2>
      <div className="filter-section">
        <input
          type="text"
          placeholder="Search by Source/Destination/IP"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select onChange={(e) => setFilterProtocol(e.target.value)} value={filterProtocol}>
          <option value="">All Protocols</option>
          <option value="TCP">TCP</option>
          <option value="UDP">UDP</option>
          <option value="ICMP">ICMP</option>
        </select>
        <button onClick={clearLogs}>Clear Logs</button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Protocol</th>
            <th>Size</th>
          </tr>
        </thead>
        <tbody>
          {filteredPackets.map((pkt) => (
            <tr key={pkt.id}>
              <td>{pkt.id}</td>
              <td>{pkt.src}</td>
              <td>{pkt.dst}</td>
              <td>{pkt.protocol}</td>
              <td>{pkt.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Logs;
