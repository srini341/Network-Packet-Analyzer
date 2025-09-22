# Network-Packet-Analyzer

Project Overview: Packet Analyzer Dashboard

Goal:
A real-time network packet monitoring dashboard that shows live network traffic (TCP, UDP, ICMP), packet statistics, and trends.

Architecture
1️⃣ Backend (Python + FastAPI + Scapy)

Captures network packets from your system using scapy.

Converts packets to JSON objects with:

id → unique packet ID

time → capture timestamp

source → source IP

destination → destination IP

protocol → TCP/UDP/ICMP

length → packet size in bytes

Serves packets over WebSocket (/ws) for real-time updates.

Optional fallback to mock packets if admin/root is not available.

2️⃣ Frontend (React + TypeScript + Tailwind + Recharts)

Connects to backend WebSocket to receive live packets.

Displays packets in a table with:

Flashing new rows

Sparkline for packet size trends

Charts:

Line chart for TCP/UDP/ICMP trends over time

Sidebar showing packet counts

Filters & Search:

Filter by protocol

Search by source/destination IP

Features:

Dark mode toggle

Live/Mock packet toggle

Real-time updates without page reload

3️⃣ Data Flow
Network packets
      ↓
[Backend captures with Scapy]
      ↓
[Convert to JSON]
      ↓
[Send via WebSocket]
      ↓
[Frontend receives JSON]
      ↓
[Update state → Table + Charts + Sidebar]

4️⃣ Special Notes

Mock packets allow development without admin/root privileges.

Toggle button in frontend allows switching between live packets and mock packets for testing.

Frontend is fully responsive with animations for better visualization.
