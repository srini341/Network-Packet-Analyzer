import { useState, useEffect, useRef } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";
import { Sparklines, SparklinesLine } from "react-sparklines";

type Packet = {
  id: number;
  time: string;
  source: string;
  destination: string;
  protocol: "TCP" | "UDP" | "ICMP";
  length: number;
};

const initialPackets: Packet[] = [
  { id: 1, time: "10:00:01", source: "192.168.1.5", destination: "8.8.8.8", protocol: "TCP", length: 60 },
  { id: 2, time: "10:00:02", source: "192.168.1.5", destination: "8.8.4.4", protocol: "UDP", length: 52 },
  { id: 3, time: "10:00:03", source: "10.0.0.3", destination: "192.168.1.5", protocol: "ICMP", length: 74 },
];

const protocolColors: Record<string, string> = {
  TCP: "bg-blue-100 dark:bg-blue-900/40 border-l-4 border-blue-500",
  UDP: "bg-green-100 dark:bg-green-900/40 border-l-4 border-green-500",
  ICMP: "bg-orange-100 dark:bg-orange-900/40 border-l-4 border-orange-500",
};

export default function Dashboard() {
  const [packets, setPackets] = useState<Packet[]>(initialPackets);
  const [filterProtocol, setFilterProtocol] = useState("");
  const [searchIP, setSearchIP] = useState("");
  const [flashIds, setFlashIds] = useState<number[]>([]);
  const [chartData, setChartData] = useState<{ time: string; TCP: number; UDP: number; ICMP: number }[]>([]);
  const tableRef = useRef<HTMLTableSectionElement>(null);
  const [darkMode, setDarkMode] = useState(false);

  const [tcpCount, setTcpCount] = useState(0);
  const [udpCount, setUdpCount] = useState(0);
  const [icmpCount, setIcmpCount] = useState(0);

  // Simulate incoming packets
  useEffect(() => {
    const interval = setInterval(() => {
      const nextId = packets.length + 1;
      const protocols: Packet["protocol"][] = ["TCP", "UDP", "ICMP"];
      const randomProtocol = protocols[Math.floor(Math.random() * protocols.length)];
      const newPacket: Packet = {
        id: nextId,
        time: new Date().toLocaleTimeString(),
        source: `192.168.1.${Math.floor(Math.random() * 255)}`,
        destination: `10.0.0.${Math.floor(Math.random() * 255)}`,
        protocol: randomProtocol,
        length: Math.floor(Math.random() * 100) + 40,
      };
      setPackets((prev) => [...prev, newPacket]);
      setFlashIds((prev) => [...prev, nextId]);
    }, 3000);

    return () => clearInterval(interval);
  }, [packets.length]);

  // Remove flash after animation
  useEffect(() => {
    if (flashIds.length > 0) {
      const timer = setTimeout(() => setFlashIds([]), 1500);
      return () => clearTimeout(timer);
    }
  }, [flashIds]);

  // Auto-scroll table
  useEffect(() => {
    if (tableRef.current) {
      tableRef.current.scrollTop = tableRef.current.scrollHeight;
    }
  }, [packets, filterProtocol, searchIP]);

  // Update chart & sidebar counts
  useEffect(() => {
    const interval = setInterval(() => {
      const last10Packets = packets.slice(-10);
      const tcpC = last10Packets.filter((p) => p.protocol === "TCP").length;
      const udpC = last10Packets.filter((p) => p.protocol === "UDP").length;
      const icmpC = last10Packets.filter((p) => p.protocol === "ICMP").length;
      const time = new Date().toLocaleTimeString();

      setChartData((prev) => [
        ...prev.slice(-9),
        { time, TCP: tcpC, UDP: udpC, ICMP: icmpC },
      ]);

      setTcpCount(tcpC);
      setUdpCount(udpC);
      setIcmpCount(icmpC);
    }, 3000);

    return () => clearInterval(interval);
  }, [packets]);

  const filteredPackets = packets.filter((p) => {
    const matchProtocol = filterProtocol ? p.protocol === filterProtocol : true;
    const matchIP =
      searchIP === "" || p.source.includes(searchIP) || p.destination.includes(searchIP);
    return matchProtocol && matchIP;
  });

  const getSparkData = (protocol: string) => {
    const lastPackets = packets.filter((p) => p.protocol === protocol).slice(-5);
    return lastPackets.map((p) => p.length);
  };

  return (
    <div className={`${darkMode ? "dark" : ""} flex h-screen w-full overflow-hidden`}>
      {/* Sidebar */}
      <aside className="w-56 bg-gray-800 text-white flex flex-col">
        <div className="p-6 font-bold text-xl border-b border-gray-700 flex items-center justify-between">
          Packet Analyzer
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-2 p-1 rounded bg-gray-600 hover:bg-gray-700 text-sm"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-3">
          {[
            { label: "TCP", color: "blue", count: tcpCount, icon: "🟦" },
            { label: "UDP", color: "green", count: udpCount, icon: "🟩" },
            { label: "ICMP", color: "orange", count: icmpCount, icon: "🟧" },
          ].map((item) => (
            <div
              key={item.label}
              className={`flex items-center justify-between gap-3 p-2 rounded cursor-pointer hover:bg-gray-700 transition-all duration-500 ${
                item.count > 0 ? "animate-pulse" : ""
              }`}
              title={`${item.label} packets: ${item.count}`}
            >
              <span className="flex items-center gap-2 text-lg">
                {item.icon} {item.label}
              </span>
              <span className={`font-bold text-${item.color}-400`}>{item.count}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <Card className="shadow-xl w-full">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-xl flex items-center justify-between">
            <CardTitle className="text-xl font-bold">Packet Dashboard</CardTitle>
          </CardHeader>

          <CardContent className="p-6 w-full">
            {/* Packet Rate Chart */}
            <div className="w-full h-44 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                  <XAxis dataKey="time" stroke="#888" />
                  <YAxis allowDecimals={false} stroke="#888" />
                  <Tooltip wrapperStyle={{ borderRadius: 8 }} />
                  <Legend verticalAlign="top" height={36} />
                  <Line type="monotone" dataKey="TCP" stroke="#3b82f6" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="UDP" stroke="#10b981" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="ICMP" stroke="#f97316" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Filters */}
            <div className="flex gap-4 mb-6">
              <select
                value={filterProtocol}
                onChange={(e) => setFilterProtocol(e.target.value)}
                className="px-3 py-2 rounded-md border bg-white dark:bg-gray-700 dark:text-white"
              >
                <option value="">All Protocols</option>
                <option value="TCP">TCP</option>
                <option value="UDP">UDP</option>
                <option value="ICMP">ICMP</option>
              </select>

              <input
                type="text"
                placeholder="Search by IP..."
                value={searchIP}
                onChange={(e) => setSearchIP(e.target.value)}
                className="px-3 py-2 rounded-md border flex-1 bg-white dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Packet Table */}
            <div className="overflow-y-auto max-h-[500px] w-full">
              <Table className="rounded-lg overflow-hidden border w-full">
                <TableHeader className="bg-gradient-to-r from-blue-500 to-purple-500 text-white sticky top-0 z-10">
                  <TableRow>
                    <TableHead className="p-3">Time</TableHead>
                    <TableHead className="p-3">Source IP</TableHead>
                    <TableHead className="p-3">Destination IP</TableHead>
                    <TableHead className="p-3">Protocol</TableHead>
                    <TableHead className="p-3">Length</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody ref={tableRef}>
                  {filteredPackets.length > 0 ? (
                    filteredPackets.map((p) => {
                      const isHighlighted =
                        searchIP && (p.source.includes(searchIP) || p.destination.includes(searchIP));
                      const isFlashing = flashIds.includes(p.id);

                      return (
                        <TableRow
                          key={p.id}
                          className={`
                            ${protocolColors[p.protocol]} 
                            ${isHighlighted ? "ring-2 ring-yellow-400 dark:ring-yellow-300" : ""}
                            ${isFlashing ? "animate-flash ripple-effect" : ""}
                            transition-all duration-500 ease-in-out
                            hover:scale-105 hover:shadow-lg
                            hover:bg-gradient-to-r hover:from-blue-200 hover:to-purple-200 dark:hover:from-blue-800 dark:hover:to-purple-800
                            relative
                          `}
                          title={`Source: ${p.source}, Destination: ${p.destination}, Protocol: ${p.protocol}`}
                        >
                          <TableCell className="p-3">{p.time}</TableCell>
                          <TableCell className="p-3">{p.source}</TableCell>
                          <TableCell className="p-3">{p.destination}</TableCell>
                          <TableCell className="p-3 font-semibold flex items-center gap-2">
                            {p.protocol}
                            <div className="w-16 h-4">
                              <Sparklines data={getSparkData(p.protocol)}>
                                <SparklinesLine
                                  color={
                                    p.protocol === "TCP"
                                      ? "#3b82f6"
                                      : p.protocol === "UDP"
                                      ? "#10b981"
                                      : "#f97316"
                                  }
                                  style={{ strokeWidth: 2, fill: "none" }}
                                />
                              </Sparklines>
                            </div>
                          </TableCell>
                          <TableCell className="p-3">{p.length}</TableCell>
                          {isFlashing && (
                            <span className="absolute inset-0 bg-white/30 rounded animate-ripple pointer-events-none" />
                          )}
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center p-4 text-gray-500">
                        No packets found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Animations */}
      <style>{`
        @keyframes slideIn {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes flashGradient {
          0% { background: linear-gradient(90deg, #fffb00, #ff5400); }
          50% { background: linear-gradient(90deg, #ff5400, #00ffcb); }
          100% { background: none; }
        }
        @keyframes ripple {
          0% { transform: scale(0); opacity: 0.5; }
          50% { transform: scale(1.5); opacity: 0.3; }
          100% { transform: scale(2); opacity: 0; }
        }
        .animate-flash {
          animation: slideIn 0.5s forwards, flashGradient 1.5s ease-out;
        }
        .animate-ripple {
          animation: ripple 1s ease-out;
        }
        .animate-pulse {
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.1); opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}
